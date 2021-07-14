import { theme } from '../src/styles/theme';
import { ThemeProvider } from '@material-ui/styles';
import { CssBaseline, StylesProvider } from '@material-ui/core';
import { Global } from '@emotion/react';
import { formStyles } from '../src/styles/form.styles';
import { useEffect } from 'react';
import { SWRConfig } from 'swr';
import { api } from '../src/api';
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
