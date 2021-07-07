import { theme } from '../src/styles/theme';
import { ThemeProvider } from '@material-ui/styles';
import { CookiesProvider } from 'react-cookie';
import { CssBaseline, StylesProvider } from '@material-ui/core';
import { Global } from '@emotion/react';
import { formStyles } from '../src/styles/form.styles';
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
					<Global styles={formStyles} />
					<Component {...pageProps} />
				</StylesProvider>
			</ThemeProvider>
		</CookiesProvider>
	);
}
