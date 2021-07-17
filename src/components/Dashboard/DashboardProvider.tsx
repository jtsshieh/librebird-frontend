/* This file is a part of Librebird.
 *
 * Copyright (C) 2021 Justin Shieh <jtsshieh@outlook.com>
 *
 * Librebird is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * Librebird is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS for a particular purpose.  See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * with Librebird.  If not, see <https://www.gnu.org/licenses/>.
 */

import { createContext, ReactNode, useCallback, useEffect, useState } from 'react';
import useSWR from 'swr';
import { Self } from '../../../interfaces/Dashboard';
import { useRouter } from 'next/router';
import { api } from '../../api';
import { CircularProgress } from '@material-ui/core';
import { io, Socket } from 'socket.io-client';

interface DashboardContextData {
	user: Self;
	logout: () => void;
	userSocket: Socket;
}

export const DashboardContext = createContext<DashboardContextData>(null);

export function DashboardProvider({ children }: { children: ReactNode }) {
	const { data: user, error } = useSWR<Self>('accounts/self');
	const [socket, setSocket] = useState<Socket>();
	const router = useRouter();
	const logout = useCallback(() => {
		api.post('accounts/logout')
			.then(() => router.push('/'));
	}, []);

	useEffect(() => {
		if (error) router.replace('/login');
	}, [user, error]);

	useEffect(() => {
		if (!user) return;

		if (!socket) setSocket(io(`${process.env.NEXT_PUBLIC_GATEWAY_URL}/user`, { transports: ['websocket'] }));
	}, [user]);

	if (!user || !socket) return <CircularProgress />;

	return (
		<DashboardContext.Provider value={{ user, logout, userSocket: socket }} >
			{children}
		</DashboardContext.Provider>
	);
}
