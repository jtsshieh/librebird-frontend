import { createMuiTheme } from '@material-ui/core/styles';

export const theme = createMuiTheme({
	palette: {
		type: 'dark',
		primary: { main: '#7672df' },
		secondary: { main: '#3f3d6b' },
	},
	typography: {
		fontFamily: 'Inter',
		h1: { fontFamily: 'Barlow', fontSize: '3.5rem', fontWeight: 600 },
		h2: { fontFamily: 'Barlow', fontSize: '2rem', fontWeight: 400 },
	},
	overrides: {
		MuiCssBaseline: {
			'@global': {
				body: {
					fontFamily: 'Inter',
					backgroundColor: '#2c2c2c',
					color: '#ffffff',
					fontSize: '12pt',
					lineHeight: 1.5,
					minHeight: '100vh',
				},
				hr: {
					margin: '1rem 0',
					border: 'none',
					borderTop: '1px solid',
				},
				a: {
					'color': '#acacac',
					'textDecoration': 'none',
					'&:hover': {
						color: '#f0f0f0',
						cursor: 'pointer',
						textDecoration: 'none',
					},
				},
			},
		},
	},
});
