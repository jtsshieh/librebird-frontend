import { makeStyles } from '@material-ui/core/styles';

export const useHomeStyles = makeStyles({
	'contentWrapper': {
		'display': 'flex',
		'flexDirection': 'column',
		'alignItems': 'center',
		'textAlign': 'center',
		'& $heading': {
			'fontFamily': 'Barlow',
			'fontSize': '3.25rem',
			'marginBottom': '1rem',
			'fontWeight': 'bold',
			'& $librebird': { color: '#706ad1' },
		},
		'& $subtext': {
			color: 'rgb(226, 232, 240)',
			fontSize: '1.25rem',
			margin: '0 auto',
			width: '45%',
		},
	},
	'heading': {},
	'subheading': {},
	'librebird': {},
	'highlight': {},
	'paper': {},
	'subtext': {
		'& $highlight': {
			background: 'rgba(104, 211, 145, 0.2) none repeat scroll 0% 0%',
			borderRadius: '5px',
			color: '#9ae6b4',
			padding: '2px 0.25rem',
		},
	},
	'buttons': { marginTop: '0.5rem' },
	'featureBox': {
		'flexGrow': 1,
		'marginTop': '1rem',
		'& $paper': { padding: '1rem' },
		'& $heading': {
			fontSize: '1.25rem',
			fontWeight: 300,
		},
	},
	'conclusion': {
		'textAlign': 'center',
		'& $heading': {
			fontWeight: 'bold',
			fontSize: '1.5rem',
			fontFamily: 'Barlow',
		},
		'& $subheading': { fontSize: '1.25rem' },
	},
	'@media screen and (max-width: 560px)': { contentWrapper: { '& $subtext': { width: '90%' } } },
});
