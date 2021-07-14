import { createContext, ReactNode, useCallback, useEffect, useState } from 'react';
import useSWR from 'swr';
import { Self } from '../../interfaces/Dashboard';
import { useRouter } from 'next/router';
import { api } from '../../src/api';
import { CircularProgress } from '@material-ui/core';

interface DashboardContextData {
	user: Self;
	logout: () => void;
}

export const DashboardContext = createContext<DashboardContextData>(null);

export function DashboardProvider({ children }: { children: ReactNode }) {
	const { data: user, error } = useSWR<Self>('accounts/self');
	const router = useRouter();
	const logout = useCallback(() => {
		api.post('accounts/logout')
			.then(() => router.push('/'));
	}, []);

	useEffect(() => {
		if (error) router.replace('/login');
	}, [user, error]);

	if (!user) return <CircularProgress />;

	return (
		<DashboardContext.Provider value={{ user, logout }} >
			{children}
		</DashboardContext.Provider>
	);
}
