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

import { theme } from '../styles/theme';
import { ThemeProvider } from '@material-ui/styles';
import { CssBaseline, StylesProvider } from '@material-ui/core';
import { Global } from '@emotion/react';
import { formStyles } from '../styles/form.styles';
import { useEffect } from 'react';
import { SWRConfig } from 'swr';
import { api } from '../api';
import { useRouter } from 'next/router';
import { DashboardProvider } from '../components/Dashboard/DashboardProvider';

export default function App({ Component, pageProps }) {
	const router = useRouter();

	useEffect(() => {
		const jssStyles = document.querySelector('#jss-server-side');
		if (jssStyles) jssStyles.parentElement.removeChild(jssStyles);
	}, []);

	return (
		<ThemeProvider theme={theme}>
			<StylesProvider injectFirst>
				<SWRConfig value={{ fetcher: (url) => api.get(url).body }}>
					<CssBaseline />
					<Global styles={formStyles} />

					{ router.pathname.startsWith('/dashboard')
						? <DashboardProvider>
							<Component {...pageProps} />
						</DashboardProvider>
						: <Component {...pageProps} />
					}
				</SWRConfig>
			</StylesProvider>
		</ThemeProvider>
	);
}
