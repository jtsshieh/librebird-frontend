import { Container } from '@material-ui/core';
import Head from 'next/head';
import { ReactNode } from 'react';
import { Footer, Navbar } from '.';
import { layoutStyles } from '../src/styles/layout.styles';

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
		</div>
	);
}
