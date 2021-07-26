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
import { useRouter } from 'next/router';
import { api } from '../api';

export function useLogin() {
	const [started, setStarted] = useState(false);
	const login = useCallback(() => setStarted(true), []);
	const router = useRouter();

	useEffect( () => {
		if (!started) return;

		const popup = window.open(api.url('auth'), '_blank', 'width=500,height=750');
		if (!popup) {
			router.push(api.url('auth'));
			return;
		}

		let action;

		const poll = setInterval(() => {
			if (!popup.closed) return;
			cleanup();

			if (!action) {
				router.push({
					pathname: '/',
					query: { error: 'The popup window unexpectedly closed.' },
				}, '/');
			} else {
				action();
			}

			setStarted(false);
		}, 500);

		function messageListener(event: MessageEvent) {
			if (
				event.origin !== process.env.NEXT_PUBLIC_API_URL
				|| typeof event.data !== 'object'
				|| !event.data.target
				|| event.data.target !== 'librebird'
			) return;

			if (!event.data.url) {
				action = () => router.push({
					pathname: '/',
					query: { error: 'An unknown error has occurred. Please try again later.' },
				}, '/');
			} else {
				action = () => router.push(event.data.url);
			}

			popup.close();
		}

		function cleanup() {
			window.removeEventListener('message', messageListener);
			clearInterval(poll);
		}

		window.addEventListener('message', messageListener);

		return cleanup;
	}, [started]);

	return { login };
}
