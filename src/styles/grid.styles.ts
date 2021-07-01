import { makeStyles } from '@material-ui/core';

const resolveColumns = (columns: number) => {
	const value: '1fr'[] = [];
	for (let i = 0; i < columns; i++) value.push('1fr');
	return value.join(' ');
};

export const useGridStyles = (columns: number) => {
	return makeStyles({
		container: {
			display: 'grid',
			gridTemplateColumns: resolveColumns(columns),
			gap: '0.5rem',
		},
		item: {},
	})();
};
