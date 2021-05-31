import Link from 'next/link';
import { Layout } from '../components';
import { useErrorStyles } from '../src/styles/error.styles';
import { useHelperStyles } from '../src/styles/helper.styles';

export default function NotFound() {
	const helperStyles = useHelperStyles();
	const styles = useErrorStyles();

	return (
		<Layout
			title="Page Not Found"
			description="Uh oh, it seems that you've stumbled across the wrong path. Whatever you're looking for is nowhere in sight."
			author="Hiroyuki <weeb_hiroyuki@outlook.com>"
			keywords={['Librebird', 'open-source', 'e-mail', 'email', 'electronic mail', 'secure mail', 'private mail', 'email management']}
			nav
			footer
		>
			<div className={helperStyles.centre}>
				<h1>Adrift in wonderland.</h1>
				<p className={styles.text}>Uh oh, are you lost? The page you're looking for was not found. Let's return <Link href="/">home</Link> for now.</p>
				<img src="/svg/lost.svg" className={styles.lost} />
			</div>
		</Layout>
	);
}
