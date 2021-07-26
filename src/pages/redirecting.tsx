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

import { helperStyles } from '../styles/helper.styles';
import { Typography } from '@material-ui/core';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import Layout from '../components/Layout';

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
