import { css } from '@emotion/react';

export const footerStyles = {
	footer: css({
		backgroundColor: '#131416',
		textAlign: 'center',
		paddingTop: '1rem',
		marginTop: '1rem',
	}),
	section: css({
		padding: '0 .75rem 1rem',
		maxWidth: 1280,
		margin: '0 auto',
	}),
	gridContainer: css({
		'display': 'grid',
		'gridTemplateColumns': '5fr 4fr 3fr',
		'gridAutoRows': 'auto',
		'gap': '1rem',
		'@media screen and (max-width: 960px)': { gridTemplateColumns: '1fr' },
	}),
	header: css({
		textTransform: 'uppercase',
		letterSpacing: '3px',
		marginBottom: '1rem',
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
	copyright: css({
		backgroundColor: '#26282e',
		padding: '1rem',
	}),
};
