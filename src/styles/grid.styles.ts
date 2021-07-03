import { css } from '@emotion/react';

export const createGridStyles = (columns: number) => {
	return {
		container: css({
			'display': 'grid',
			'gridTemplateColumns': new Array(columns).fill('1fr').join(' '),
			'gridAutoRows': 'auto',
			'gap': '0.5rem',
			'@media screen and (max-width: 720px)': { gridTemplateColumns: new Array(2).fill('1fr').join(' ') },
			'@media screen and (max-width: 500px)': { gridTemplateColumns: '1fr' },
		}),
		item: css({ height: '100%' }),
	};
};
