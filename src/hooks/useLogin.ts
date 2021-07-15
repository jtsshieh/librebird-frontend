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
	const stop = useCallback(() => setStarted(false), []);
	const router = useRouter();

	useEffect(() => {
		if (!started) return;
		const popup = window.open(api.url('auth'), '_blank', 'width=500,height=750');

		const pollTimer = setInterval(() => {
			if (popup.closed) {
				stop();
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

			const payload: LoginPayload = event.data.payload;

			stop();
			if (!('type' in payload) ) {
				router.push({
					pathname: '/',
					query: { error: 'An unknown error has occurred. Please try again.' },
				}, '/');
			} else if (payload.type === 'error') {
				router.push({
					pathname: '/',
					query: { error: payload.details },
				}, '/');
			} else if (payload.type === 'onboarding') {
				router.push({
					pathname: '/onboarding',
					query: { access_token: payload.accessToken },
				}, '/onboarding');
			} else if (payload.type === 'success') {
				router.push('/dashboard');
			} else {
				router.push({
					pathname: '/',
					query: { error: 'An unknown error has occurred. Please try again.' },
				}, '/');
			}

			popup.close();
		};

		window.addEventListener('message', messageListener, false);

		return () => {
			window.removeEventListener('message', messageListener);
			clearInterval(pollTimer);
		};
	}, [started]);


	return { start };
}
