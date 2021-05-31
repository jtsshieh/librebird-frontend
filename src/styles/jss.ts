import { jssPreset } from '@material-ui/core';
import { create } from 'jss';

export const jss = create({
	plugins: jssPreset().plugins,
	id: { minify: true },
});
