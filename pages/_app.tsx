import { theme } from '../src/styles/theme';
import { ThemeProvider } from '@material-ui/styles';
import { CookiesProvider } from 'react-cookie';
import { CssBaseline, StylesProvider } from '@material-ui/core';
import { Global } from '@emotion/react';
import { formStyles } from '../src/styles/form.styles';

export default function App({ Component, pageProps }) {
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
