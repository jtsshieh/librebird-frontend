import { css } from '@emotion/react';

export const footerStyles = {
	footer: css({
		backgroundColor: '#131416',
		textAlign: 'center',
		paddingTop: '1rem',
		marginTop: '1rem',
	}),
	header: css({
		textTransform: 'uppercase',
		letterSpacing: '3px',
		marginBottom: '1rem',
	}),
	section: css({ padding: '0 .75rem 1rem' }),
	copyright: css({
		backgroundColor: '#26282e',
		padding: '1rem',
	}),
	list: css({
		'listStyle': 'none',
		'padding': 0,
		'color': '#acacac',
		'& li:hover': {
			cursor: 'pointer',
			color: '#f0f0f0',
		},
	}),
};
