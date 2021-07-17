/* This file is a part of Librebird.
 *
 * Copyright (C) 2021 Rahul Kissoon <weeb_hiroyuki@outlook.com>, Justin Shieh <jtsshieh@outlook.com>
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

import { useCallback, useEffect, useState } from 'react';
import { api } from '../api';
import { useRouter } from 'next/router';

export function useLogin() {
	const [started, setStarted] = useState(false);
	const start = useCallback(() => setStarted(true), []);
	const stop = useCallback(() => setStarted(false), []);
	const router = useRouter();

	useEffect(() => {
		if (!started) return;
		const popup = window.open(api.url('auth'), '_blank', 'width=500,height=750');

		popup.onclose = () => {
			stop();
			router.push({
				pathname: '/',
				query: { error: 'The popup window unexpectedly closed.' },
			}, '/');
		};

		const messageListener = (event: MessageEvent) => {
			if (event.origin !== window.location.origin) return;
			stop();

			const url: string = event.data.url;
			if (!url) {
				router.push({
					pathname: '/',
					query: { error: 'An unknown error has occurred. Please try again later.' },
				}, '/');
			} else {
				router.push(url);
			}
			popup.close();
		};

		window.addEventListener('message', messageListener, false);

		return () => {
			window.removeEventListener('message', messageListener);
		};
	}, [started]);

	return { start };
}
