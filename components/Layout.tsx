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
	container?: boolean;
	parent?: JSX.Element;
}

export default function Layout(props: LayoutProps) {
	return (
		<div css={props.footer && layoutStyles.layout}>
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
				<link href="https://fonts.googleapis.com/css2?family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
				<link
					href="https://fonts.googleapis.com/css2?family=Barlow:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&family=Inter:wght@100;200;300;400;500;600;700;800;900&display=swap"
					rel="stylesheet" />
				{props.image && <meta name="og:image" content={props.image} />}
			</Head>

			{props.nav && <Navbar />}
			{props.container ? <Container>{props.children}</Container> : props.children}
			{props.footer && <Footer />}
		</div>
	);
}
