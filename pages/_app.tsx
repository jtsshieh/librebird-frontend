import { theme } from '../src/styles/theme';
import { ThemeProvider } from '@material-ui/styles';
import { CookiesProvider } from 'react-cookie';
import '../src/styles/globals.css';
import { CssBaseline, StylesProvider } from '@material-ui/core';
import { useEffect } from 'react';

export default function App({ Component, pageProps }) {
	useEffect(() => {
		const jssStyles = document.querySelector('#jss-server-side');
		if (jssStyles) jssStyles.parentElement.removeChild(jssStyles);
	}, []);

	return (
		<CookiesProvider>
			<ThemeProvider theme={theme}>
				<StylesProvider injectFirst>
					<CssBaseline />
					<Component {...pageProps} />
				</StylesProvider>
			</ThemeProvider>
		</CookiesProvider>
	);
}
