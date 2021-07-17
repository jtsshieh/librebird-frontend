import Link from 'next/link';
import { Layout } from '../components';
import { errorStyles } from '../styles/error.styles';
import { helperStyles } from '../styles/helper.styles';
import { Typography } from '@material-ui/core';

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
