import { createMuiTheme } from '@material-ui/core/styles';
import { grey } from '@material-ui/core/colors';

export const theme = createMuiTheme({
	shape: { borderRadius: 7.5 },
	palette: {
		type: 'dark',
		primary: { main: '#7672df' },
		secondary: { main: '#3f3d6b' },
	},
	typography: {
		fontFamily: 'Inter',
		h1: { fontFamily: 'Barlow', fontSize: '3.5rem', fontWeight: 600 },
		h2: { fontFamily: 'Barlow', fontSize: '2rem', fontWeight: 400 },
		h3: { fontFamily: 'Barlow', fontSize: '1.5rem', fontWeight: 600 },
		h4: { fontFamily: 'Inter', fontSize: '1.25rem', fontWeight: 300 },
		subtitle1: { fontFamily: 'Inter', fontSize: '1.25rem', color: grey[300], lineHeight: 1.5 },
		body1: { fontFamily: 'Inter' },
	},
	overrides: {
		MuiCssBaseline: {
			'@global': {
				'body': {
					fontFamily: 'Inter',
					backgroundColor: '#2c2c2c',
					color: '#ffffff',
					fontSize: '12pt',
					lineHeight: 1.5,
					minHeight: '100vh',
				},
				'hr': {
					margin: '1rem 0',
					border: 'none',
					borderTop: '1px solid',
				},
				'a': {
					'color': '#acacac',
					'textDecoration': 'none',
					'&:hover': {
						color: '#f0f0f0',
						cursor: 'pointer',
						textDecoration: 'none',
					},
				},
				'::-webkit-scrollbar-track': { background: '#303030' },
				'::-webkit-scrollbar-thumb': { background: '#6b6b6b', borderRadius: 7.5 },
				'::-webkit-scrollbar-thumb:hover': { background: '#959595' },
			},
		},
	},
});
