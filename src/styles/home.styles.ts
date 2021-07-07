import { css } from '@emotion/react';

export const homeStyles = {
	contentWrapper: {
		container: css({
			display: 'flex',
			flexDirection: 'column',
			alignItems: 'center',
			textAlign: 'center',
			gap: '1rem',
		}),
		librebird: css({ color: '#706ad1' }),
		highlight: css({
			background: 'rgba(104, 211, 145, 0.2) none repeat scroll 0% 0%',
			borderRadius: '5px',
			color: '#9ae6b4',
			padding: '2px 0.25rem',
		}),
		subtext: css({
			'width': '45%',
			'@media screen and (max-width: 560px)': { width: '90%' },
		}),
	},

	featureBox: {
		container: css({ marginTop: '1rem' }),
		card: css({
			padding: '1rem',
			display: 'flex',
			flexDirection: 'column',
			gap: '1rem',
		}),
	},
	conclusion: {
		heading: css({
			fontWeight: 'bold',
			fontSize: '1.5rem',
			fontFamily: 'Barlow',
		}),
		subheading: css({ fontSize: '1.25rem' }),
	},
};
