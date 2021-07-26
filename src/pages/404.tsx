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

import Link from 'next/link';
import { errorStyles } from '../styles/error.styles';
import { helperStyles } from '../styles/helper.styles';
import { Typography } from '@material-ui/core';
import Layout from '../components/Layout';

export default function NotFound() {
	return (
		<Layout
			title="Page Not Found"
			description="Uh oh, it seems that you've stumbled across the wrong path. Whatever you're looking for is nowhere in sight."
			nav
			footer
		>
			<div css={[helperStyles.centre, helperStyles.fullHeight]}>
				<Typography variant={'h1'}>Adrift in wonderland.</Typography>
				<p css={errorStyles.text}>Uh oh, are you lost? The page you're looking for was not found. Let's return <Link href="/">home</Link> for now.</p>
				<img alt={'Lost'} src="/svg/lost.svg" css={helperStyles.svgDrawing} />
			</div>
		</Layout>
	);
}
