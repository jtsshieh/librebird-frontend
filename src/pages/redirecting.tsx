import { Layout } from '../components';
import { helperStyles } from '../styles/helper.styles';
import { Typography } from '@material-ui/core';
import { useRouter } from 'next/router';
import { useEffect } from 'react';

export default function Redirecting() {
	const router = useRouter();
	const { url, popup } = router.query;

	useEffect(() => {
		if (!router.isReady) return;
		if (!url || Array.isArray(url) || !url.startsWith('/')) {
			router.push({
				pathname: '/',
				query: { error: 'An internal processing error occurred. Please try again.' },
			}, '/');
			return;
		}

		setTimeout(() => {
			if (popup === 'true') {
				window.removeEventListener('close', null);
				if (window.opener) window.opener.postMessage({ url }, window.location.origin);
			} else {
				router.push(url);
			}
		}, 150);
	}, [router.isReady]);

	return (
		<Layout
			title="Redirecting"
			description="Buckle up and sit tight! Mysterious space ninja are hastily shuttling you to your destination."
			nav
			footer
		>
			<div css={[helperStyles.centre, helperStyles.fullHeight]}>
				<Typography variant={'h1'}>Shifting gears</Typography>
				<p>Buckle up and sit tight! You're being teleported to secret chambers guarded by maleficent hydras and magical wizards by mysterious space ninja drifting in the shadows.</p>
				<img alt={'Unlock'} src="/svg/unlock.svg" css={helperStyles.svgDrawing} />
			</div>
		</Layout>
	);
}
