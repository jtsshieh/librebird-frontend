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
