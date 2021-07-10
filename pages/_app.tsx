import { theme } from '../src/styles/theme';
import { ThemeProvider } from '@material-ui/styles';
import { CookiesProvider } from 'react-cookie';
import { CssBaseline, StylesProvider } from '@material-ui/core';
import { Global } from '@emotion/react';
import { formStyles } from '../src/styles/form.styles';
import { useEffect } from 'react';
import { SWRConfig } from 'swr';
import { api } from '../src/api';

export default function App({ Component, pageProps }) {
	useEffect(() => {
		const jssStyles = document.querySelector('#jss-server-side');
		if (jssStyles) jssStyles.parentElement.removeChild(jssStyles);
	}, []);

	return (
		<CookiesProvider>
			<ThemeProvider theme={theme}>
				<StylesProvider injectFirst>
					<SWRConfig value={{ fetcher: async (url) => (await api.get(url)).body }}>
						<CssBaseline />
						<Global styles={formStyles} />
						<Component {...pageProps} />
					</SWRConfig>
				</StylesProvider>
			</ThemeProvider>
		</CookiesProvider>
	);
}
