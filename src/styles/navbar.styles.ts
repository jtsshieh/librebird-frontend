import { makeStyles } from '@material-ui/core/styles';

export const useNavbarStyles = makeStyles({
	root: { margin: '-1rem -1rem 1rem' },
	bannerBox: {
		'textAlign': 'center',
		'& $banner': {
			height: '60px',
			width: '200px',
		},
	},
	banner: {},
});
