import { css } from '@emotion/react';

export const createGridStyles = (columns: number) => {
	return {
		container: css({
			display: 'grid',
			gridTemplateColumns: new Array(columns).fill('1fr').join(' '),
			gridAutoRows: 'auto',
			gap: '0.5rem',
		}),
		item: css({ height: '100%' }),
	};
};
