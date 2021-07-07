import { css } from '@emotion/react';
import { grey } from '@material-ui/core/colors';

export const onboardingStyles = {
	container: css({
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
		width: '100vw',
		height: '100vh',
	}),

	card: css({
		display: 'flex',
		flexDirection: 'column',
		alignItems: 'center',
		maxWidth: '700px',
		padding: '2rem',
		gap: '1rem',
	}),

	profileBox: {
		container: css({
			display: 'flex',
			alignItems: 'center',
			gap: '1rem',
		}),
		picture: css({
			borderRadius: '50%',
			height: '8rem',
			width: '8rem',
		}),
		text: {
			container: css({
				display: 'flex',
				flexDirection: 'column',
			}),
			email: css({ color: grey[400] }),
		},
	},

	blurb: css({
		color: grey[300],
		padding: '0 5rem',
	}),

	form: {
		container: css({
			display: 'flex',
			flexDirection: 'column',
			gap: '1rem',
		}),
		textFields: css({
			display: 'grid',
			gridTemplateColumns: '1fr 1fr',
		}),
		register: css({
			display: 'flex',
			justifyContent: 'center',
		}),
	},
};
