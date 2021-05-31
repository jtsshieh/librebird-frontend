import { createMuiTheme } from '@material-ui/core/styles';

export const theme = createMuiTheme({
	palette: {
		type: 'dark',
		primary: { main: '#55a7ff' },
		secondary: { main: '#3f3d6b' },
		success: { main: '#2eaa7a' },
	},
	typography: { fontFamily: 'Inter' },
	overrides: {
		MuiCssBaseline: {
			'@global': {
				body: {
					fontFamily: 'Inter',
					backgroundColor: '#2c2c2c',
					color: '#ffffff',
					margin: '1rem',
					fontSize: '12pt',
					lineHeight: 1.5,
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
