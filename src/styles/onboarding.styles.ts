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
import { grey } from '@material-ui/core/colors';

export const onboardingStyles = {
	container: css({
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
		width: '100vw',
		height: '100vh',
	}),

	card: css({
		display: 'flex',
		flexDirection: 'column',
		alignItems: 'center',
		maxWidth: '700px',
		padding: '2rem',
		gap: '1rem',
	}),

	profileBox: {
		container: css({
			display: 'flex',
			alignItems: 'center',
			gap: '1rem',
		}),
		picture: css({
			borderRadius: '50%',
			height: '8rem',
			width: '8rem',
		}),
		text: {
			container: css({
				display: 'flex',
				flexDirection: 'column',
			}),
			email: css({ color: grey[400] }),
		},
	},

	blurb: css({
		color: grey[300],
		padding: '0 5rem',
	}),

	form: {
		container: css({
			display: 'flex',
			flexDirection: 'column',
			gap: '1rem',
		}),
		textFields: css({
			display: 'grid',
			gridTemplateColumns: '1fr 1fr',
		}),
		register: css({
			display: 'flex',
			justifyContent: 'center',
		}),
	},
};
