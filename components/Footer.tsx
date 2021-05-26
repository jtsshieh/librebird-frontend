import { Grid } from '@material-ui/core';
import Link from 'next/link';
import styles from '../styles/Footer.module.css';
import helpers from '../styles/Helpers.module.css';

export default function Footer() {
	return (
		<footer className={styles.footer}>
			<div className={styles.headerSection}>
				<Grid container spacing={3}>
					<Grid item xs={12} sm={5}>
						<div className={styles.header}><i className="fas fa-space-shuttle" /> Mission</div>
						<p className={helpers.paragraph}>Join us in building a <strong>foundation</strong> that <strong>protects privacy</strong>, starting with email. We're committed to actively developing and widely distributing open-source private, reliable and productive tools to enhance and engage communication systems.</p>
					</Grid>

					<Grid item xs={12} sm={4}>
						<div className={styles.header}><i className="fas fa-info-circle" /> About</div>
						<p className={helpers.paragraph}>Team Rubellite is a non-profit organisation centred on building, maintaining, and operating decentralised open-source software and products for communities and users around the globe.</p>
					</Grid>

					<Grid item xs={12} sm={3}>
						<div className={styles.header}><i className="fas fa-list-ul" /> Resources</div>
						<ul className={`${styles.list} ${helpers.paragraph}`}>
							<Link href="https://gitlab.com/rubellite/librebird"><li><i className="fab fa-gitlab" /> GitLab</li></Link>
							<Link href="https://discord.gg/nHf2hEZ8FV"><li><i className="fab fa-discord" /> Discord server</li></Link>
							<Link href="/security"><li><i className="fas fa-lock" /> Security</li></Link>
						</ul>
					</Grid>
				</Grid>
			</div>

			<div className={`${styles.copyright} ${helpers.paragraph}`}>
				<div>© 2021 Team Rubellite. All Rights Reserved.</div>
				<div>
          By accessing or using this website, you agree to the <Link href="/terms">Terms of Service</Link> and <Link href="/privacy">Privacy Policy</Link>.
				</div>
			</div>
		</footer>
	);
}
