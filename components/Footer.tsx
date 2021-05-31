import { Grid } from '@material-ui/core';
import Link from 'next/link';
import { FaDiscord, FaGitlab, FaInfoCircle, FaListUl, FaLock, FaSpaceShuttle } from 'react-icons/fa';
import { useFooterStyles } from '../src/styles/footer.styles';
import { useHelperStyles } from '../src/styles/helper.styles';

export default function Footer() {
	const helperStyles = useHelperStyles();
	const styles = useFooterStyles();

	return (
		<footer className={styles.footer}>
			<div className={styles.section}>
				<Grid container className={styles.horizontalList} spacing={3}>
					<Grid item xs={12} sm={5}>
						<div className={styles.header}><FaSpaceShuttle className={helperStyles.svgIcon} /> Mission</div>
						<p className={helperStyles.paragraph}>Join us in building a <strong>foundation</strong> that <strong>protects privacy</strong>, starting with email. We're committed to actively developing and widely distributing open-source private, reliable and productive tools to enhance and engage communication systems.</p>
					</Grid>

					<Grid item xs={12} sm={4}>
						<div className={styles.header}><FaInfoCircle className={helperStyles.svgIcon} /> About</div>
						<p className={helperStyles.paragraph}>Team Rubellite is a non-profit organisation centred on building, maintaining, and operating decentralised open-source software and products for communities and users around the globe.</p>
					</Grid>

					<Grid item xs={12} sm={3}>
						<div className={styles.header}><FaListUl className={helperStyles.svgIcon} /> Resources</div>
						<ul className={`${styles.list} ${helperStyles.paragraph}`}>
							<Link href="https://gitlab.com/rubellite/librebird"><li><FaGitlab className={helperStyles.svgIcon} /> GitLab</li></Link>
							<Link href="https://discord.gg/nHf2hEZ8FV"><li><FaDiscord className={helperStyles.svgIcon} /> Discord server</li></Link>
							<Link href="/security"><li><FaLock className={helperStyles.svgIcon} /> Security</li></Link>
						</ul>
					</Grid>
				</Grid>
			</div>

			<div className={`${styles.copyright} ${helperStyles.paragraph}`}>
				<div>© 2021 Team Rubellite. All Rights Reserved.</div>
				<div>
          By accessing or using this website, you agree to the <Link href="/terms">Terms of Service</Link> and <Link href="/privacy">Privacy Policy</Link>.
				</div>
			</div>
		</footer>
	);
}
