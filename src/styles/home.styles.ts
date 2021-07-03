import { css } from '@emotion/react';


export const homeStyles = {
	contentWrapper: {
		container: css({
			display: 'flex',
			flexDirection: 'column',
			alignItems: 'center',
			textAlign: 'center',
		}),
		heading: css({
			fontFamily: 'Barlow',
			fontSize: '3.25rem',
			marginBottom: '1rem',
			fontWeight: 'bold',
		}),
		subheading: css({ fontSize: '1.25rem' }),
		librebird: css({ color: '#706ad1' }),
		highlight: css({
			background: 'rgba(104, 211, 145, 0.2) none repeat scroll 0% 0%',
			borderRadius: '5px',
			color: '#9ae6b4',
			padding: '2px 0.25rem',
		}),
		subtext: css({
			'color': 'rgb(226, 232, 240)',
			'fontSize': '1.25rem',
			'margin': '0 auto',
			'width': '45%',

			'@media screen and (max-width: 560px)': { width: '90%' },
		}),
	},
	buttons: css({ marginTop: '0.5rem' }),
	paper: css({ padding: '1rem' }),

	featureBox: {
		container: css({
			flexGrow: 1,
			marginTop: '1rem',
		}),
		heading: css({
			fontSize: '1.25rem',
			fontWeight: 300,
		}),
	},
	conclusion: {
		container: css({ textAlign: 'center' }),
		heading: css({
			fontWeight: 'bold',
			fontSize: '1.5rem',
			fontFamily: 'Barlow',
		}),
		subheading: css({ fontSize: '1.25rem' }),
	},
};
