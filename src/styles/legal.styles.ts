import { makeStyles } from '@material-ui/core/styles';

export const useLegalStyles = makeStyles({
	heading: {
		fontSize: '2.5rem',
		textAlign: 'center',
	},
	subheading: {
		fontSize: '1.25rem',
		textTransform: 'uppercase',
		letterSpacing: '3px',
		textAlign: 'center',
		marginBottom: '-0.75rem',
	},
	body: {
		'lineHeight': 2,
		'fontWeight': 300,
		'fontSize': '14pt',
		'& hr': { margin: '1.5rem 0 0.5rem' },
	},
});
