import Head from 'next/head';
import { ReactNode, SyntheticEvent, useEffect, useState } from 'react';
import { Footer, Navbar } from './index';
import { layoutStyles } from '../styles/layout.styles';
import { useRouter } from 'next/router';
import { Slide, Snackbar } from '@material-ui/core';
import { TransitionProps } from '@material-ui/core/transitions';

interface LayoutProps {
	title: string;
	author: string;
	children: ReactNode;
	description: string;
	keywords: string[];
	theme?: string;
	image?: string;
	nav?: boolean;
	footer?: boolean;
	fullHeight?: boolean;
}

export default function Layout(props: LayoutProps) {
	const router = useRouter();
	const [open, setOpen] = useState(false);
	const error = router.query.error;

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
				<link rel="shortcut icon" href="https://static.rubellite.ml/librebird.png" type="image/x-icon" />
				<meta name="robots" content="index, follow" />
				<meta name="author" content={props.author} />
				<meta name="keywords" content={props.keywords.join(', ')} />
				{props.image && <meta name="og:image" content={props.image} />}
			</Head>

			{props.nav && <Navbar />}
			{props.children}
			{props.footer && <Footer />}

			<Snackbar
				open={open}
				autoHideDuration={6000}
				onClose={handleClose}
				message={error}
				TransitionComponent={(transitionProps: TransitionProps) => <Slide {...transitionProps} direction="up"/>}
			/>
		</div>
	);
}
