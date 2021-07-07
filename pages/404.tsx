import Link from 'next/link';
import { Layout } from '../components';
import { errorStyles } from '../src/styles/error.styles';
import { helperStyles } from '../src/styles/helper.styles';

export default function NotFound() {
	return (
		<Layout
			title="Page Not Found"
			description="Uh oh, it seems that you've stumbled across the wrong path. Whatever you're looking for is nowhere in sight."
			author="Hiroyuki <weeb_hiroyuki@outlook.com>"
			keywords={['Librebird', 'open-source', 'e-mail', 'email', 'electronic mail', 'secure mail', 'private mail', 'email management']}
			nav
			footer
		>
			<div css={[helperStyles.centre, helperStyles.fullHeight]}>
				<h1>Adrift in wonderland.</h1>
				<p css={errorStyles.text}>Uh oh, are you lost? The page you're looking for was not found. Let's return <Link href="/">home</Link> for now.</p>
				<img src="/svg/lost.svg" css={errorStyles.lost} />
			</div>
		</Layout>
	);
}
