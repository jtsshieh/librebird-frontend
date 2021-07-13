import { useCallback, useEffect, useState } from 'react';
import { api } from '../api';
import { useRouter } from 'next/router';

type LoginPayload = ErrorPayload | OnboardingPayload | SuccessPayload;

interface ErrorPayload {
	type: 'error';
	details: string;
}

interface OnboardingPayload {
	type: 'onboarding';
	accessToken: string;
}

interface SuccessPayload {
	type: 'success';
}

export function useLogin() {
	const [started, setStarted] = useState(false);
	const start = useCallback(() => setStarted(true), []);
	const router = useRouter();

	useEffect(() => {
		if (!started) return;
		const popup = window.open(api.url('auth'), '_blank', 'width=500,height=750');

		const pollTimer = setInterval(() => {
			if (popup.closed) {
				router.push({
					pathname: '/',
					query: { error: 'The popup has been closed without authentication succeeding.' },
				}, '/');
			}
		}, 10);

		const messageListener = (event: MessageEvent) => {
			if (event.origin !== process.env.NEXT_PUBLIC_API_URL) return;
			if (typeof event.data !== 'object') return;
			if (event.data.source !== 'librebird') return;

			if (!('type' in event.data.payload) ) return router.push('/');

			const payload: LoginPayload = event.data.payload;
			if (payload.type === 'error') {
				return router.push({
					pathname: '/',
					query: { error: payload.details },
				}, '/');
			}
			if (payload.type === 'onboarding') {
				return router.push({
					pathname: '/onboarding',
					query: { access_token: payload.accessToken },
				}, '/onboarding');
			}
			if (payload.type === 'success') return router.push('/dashboard');
		};

		window.addEventListener('message', messageListener, false);

		return () => {
			window.removeEventListener('message', messageListener);
			clearInterval(pollTimer);
		};
	}, [started]);


	return { start };
}
