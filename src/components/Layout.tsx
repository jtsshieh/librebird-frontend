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

import Head from 'next/head';
import { ReactNode, useEffect, useState } from 'react';
import { layoutStyles } from '../styles/layout.styles';
import { useRouter } from 'next/router';
import { Slide, Snackbar } from '@material-ui/core';
import { Alert } from '@material-ui/lab';
import { TransitionProps } from '@material-ui/core/transitions';
import Navbar from './Navbar';
import Footer from './Footer';

interface LayoutProps {
	title: string;
	children: ReactNode;
	description: string;
	theme?: string;
	image?: string;
	nav?: boolean;
	footer?: boolean;
	fullHeight?: boolean;
}

export default function Layout(props: LayoutProps) {
	const router = useRouter();
	const [open, setOpen] = useState(false);
	const { error } = router.query;

	const handleClose = () => {
		setOpen(false);
		router.replace('/');
	};

	useEffect(() => {
		if (error) setOpen(true);
	}, [error]);


	return (
		<div css={(props.footer || props.fullHeight) && layoutStyles.layout}>
			<Head>
				<title>{props.title}</title>
				<meta name="og:site_name" content="Librebird" />
				<meta name="og:title" content={props.title} />
				<meta name="description" content={props.description} />
				<meta name="og:description" content={props.description} />
				<meta name="theme-color" content={props.theme || '#6e9cff'} />
				<link rel="shortcut icon" href="https://static.teamrubellite.org/librebird.png" type="image/x-icon" />
				<meta name="robots" content="index, follow" />
				<meta name="keywords" content={['Librebird', 'open-source', 'e-mail', 'email', 'electronic mail', 'secure mail', 'private mail', 'email management'].join(', ')} />
				{props.image && <meta name="og:image" content={props.image} />}
			</Head>

			{props.nav && <Navbar />}
			{props.children}
			{props.footer && <Footer />}

			<Snackbar
				anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
				open={open}
				autoHideDuration={6000}
				onClose={handleClose}
				TransitionComponent={(transitionProps: TransitionProps) => <Slide {...transitionProps} direction="up"/>}
			>
				<Alert severity="error">{error}</Alert>
			</Snackbar>
		</div>
	);
}
