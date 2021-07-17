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
