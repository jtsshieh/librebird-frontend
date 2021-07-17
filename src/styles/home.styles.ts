/* This file is a part of Librebird.
 *
 * Copyright (C) 2021 Rahul Kissoon <weeb_hiroyuki@outlook.com>, Justin Shieh <jtsshieh@outlook.com>
 *
 * Librebird is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * Librebird is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS for a particular purpose.  See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * with Librebird.  If not, see <https://www.gnu.org/licenses/>.
 */

import { css } from '@emotion/react';

export const homeStyles = {
	contentWrapper: {
		container: css({
			display: 'flex',
			flexDirection: 'column',
			alignItems: 'center',
			textAlign: 'center',
			gap: '1rem',
		}),
		librebird: css({ color: '#706ad1' }),
		highlight: css({
			background: 'rgba(104, 211, 145, 0.2) none repeat scroll 0% 0%',
			borderRadius: '5px',
			color: '#9ae6b4',
			padding: '2px 0.25rem',
		}),
		subtext: css({
			'width': '45%',
			'@media screen and (max-width: 600px)': { width: '90%' },
		}),
	},

	featureBox: {
		container: css({
			'marginTop': '1rem',
			'display': 'grid',
			'gridTemplateColumns': '1fr 1fr 1fr',
			'gridAutoRows': '1fr',
			'gap': '1rem',
			'@media screen and (max-width: 960px)': { gridTemplateColumns: '1fr 1fr' },
			'@media screen and (max-width: 600px)': { gridTemplateColumns: '1fr' },
		}),
		card: css({
			padding: '1rem',
			display: 'flex',
			flexDirection: 'column',
			gap: '1rem',
			height: '100%',
		}),
	},
	conclusion: {
		heading: css({
			fontWeight: 'bold',
			fontSize: '1.5rem',
			fontFamily: 'Barlow',
		}),
		subheading: css({ fontSize: '1.25rem' }),
	},
};
