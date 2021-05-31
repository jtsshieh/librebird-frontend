import { makeStyles } from '@material-ui/core/styles';

export const useHelperStyles = makeStyles({
	centre: { textAlign: 'center' },
	paragraph: { lineHeight: '1.5' },
	icon: {
		position: 'relative',
		top: '0.175em',
	},
	svgIcon: { paddingTop: '0.25rem' },
});
