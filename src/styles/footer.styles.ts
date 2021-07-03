import { css } from '@emotion/react';

export const footerStyles = {
	footer: css({
		backgroundColor: '#131416',
		textAlign: 'center',
		fontSize: '12pt',
		margin: '1rem -1rem -1rem',
		paddingTop: '1rem',
	}),
	header: css({
		textTransform: 'uppercase',
		letterSpacing: '3px',
		fontWeight: 600,
		fontSize: '1.5rem',
		fontFamily: 'Barlow',
	}),
	section: css({ padding: '0 12px 1rem' }),
	copyright: css({
		backgroundColor: '#26282e',
		padding: '1rem',
	}),
	list: css({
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
	}),
	horizontalList: css({ width: '100%' }),
};
