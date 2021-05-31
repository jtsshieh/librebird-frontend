import { makeStyles } from '@material-ui/core/styles';

export const useFooterStyles = makeStyles({
	footer: {
		backgroundColor: '#131416',
		textAlign: 'center',
		fontSize: '12pt',
		margin: '1rem -1rem -1rem',
		paddingTop: '1rem',
	},
	header: {
		'textTransform': 'uppercase',
		'letterSpacing': '3px',
		'fontWeight': 600,
		'fontSize': '1.5rem',
		'fontFamily': 'Barlow',
		'& $section': { padding: '0 12px 1rem' },
	},
	section: {},
	copyright: {
		backgroundColor: '#26282e',
		padding: '1rem',
	},
	list: {
		'listStyle': 'none',
		'paddingLeft': 0,
		'paddingRight': 0,
		'color': '#acacac',
		'& li': {
			'&:hover': {
				cursor: 'pointer',
				color: '#f0f0f0',
			},
		},
	},
	horizontalList: { width: '100%' },
});
