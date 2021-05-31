import Link from 'next/link';
import { Layout } from '../components';
import { Button, Grid, Paper } from '@material-ui/core';
import { FaFolderOpen, FaGavel, FaLock, FaKey } from 'react-icons/fa';
import { MdSettings } from 'react-icons/md';
import { IoMdSpeedometer } from 'react-icons/io';
import { useHomeStyles } from '../src/styles/home.styles';
import { useHelperStyles } from '../src/styles/helper.styles';

export default function Home() {
	const styles = useHomeStyles();
	const helperStyles = useHelperStyles();

	return (
		<Layout
			title="Librebird"
			description="Librebird is a granularly configurable and powerful on-premise email management and administration solution."
			author="Hiroyuki <weeb_hiroyuki@outlook.com>"
			keywords={['Librebird', 'open-source', 'e-mail', 'email', 'electronic mail', 'secure mail', 'private mail', 'email management']}
			nav
			footer
		>
			<div className={styles.contentWrapper}>
				<div className={styles.heading}>Introducing <span className={styles.librebird}>Librebird</span>,</div>
				<div className={`${styles.subtext} ${helperStyles.paragraph}`}>Librebird provides a fully-featured mail server and an administrative interface for <span className={styles.highlight}>efficiently</span> and <span className={styles.highlight}>reliably</span> managing inboxes, quotas, and domains.</div>
				<div className={styles.buttons}>
					<Link href="https://gitlab.com/rubellite/librebird/container">
						<Button variant="outlined">Get Started</Button>
					</Link>
				</div>
			</div>

			<div className={styles.featureBox}>
				<Grid container spacing={3}>
					<Grid item sm={4}>
						<Paper className={styles.paper}>
							<div className={styles.heading}>
								<FaLock className={helperStyles.icon} /> Secure
							</div>

							<p className={helperStyles.paragraph}>Your information and data is always secure, during transit, and when at rest.</p>
						</Paper>
					</Grid>

					<Grid item sm={4}>
						<Paper className={styles.paper}>
							<div className={styles.heading}>
								<FaKey className={helperStyles.icon} /> Private
							</div>

							<p className={helperStyles.paragraph}>Sleep soundly knowing that your data is encrypted with your individual, unique cryptographic keypairs.</p>
						</Paper>
					</Grid>

					<Grid item sm={4}>
						<Paper className={styles.paper}>
							<div className={styles.heading}>
								<IoMdSpeedometer className={helperStyles.icon} /> Efficient
							</div>

							<p className={helperStyles.paragraph}>Librebird is optimised to use minimal resources and bandwidth while being fast and reliable.</p>
						</Paper>
					</Grid>

					<Grid item sm={4}>
						<Paper className={styles.paper}>
							<div className={styles.heading}>
								<FaFolderOpen className={helperStyles.icon} /> Audit
							</div>

							<p className={helperStyles.paragraph}>Keep track of important events that occur with detailed logging and alerts.</p>
						</Paper>
					</Grid>

					<Grid item sm={4}>
						<Paper className={styles.paper}>
							<div className={styles.heading}>
								<FaGavel className={helperStyles.icon} /> Moderate
							</div>

							<p className={helperStyles.paragraph}>Reinforce guidelines and limits with granular control over accounts, mailboxes, and domains.</p>
						</Paper>
					</Grid>

					<Grid item sm={4}>
						<Paper className={styles.paper}>
							<div className={styles.heading}>
								<MdSettings className={helperStyles.icon} /> Configure
							</div>

							<p className={helperStyles.paragraph}>Customise and configure to your own preference. The sky is the limit.</p>
						</Paper>
					</Grid>
				</Grid>
			</div>

			<hr />
			<div className={`${styles.conclusion} ${helperStyles.paragraph}`}>
				<div className={styles.heading}>Unify and streamline your communications architecture.</div>
				<div className={styles.subheading}>Integrate your systems and backends with Librebird via a reliable and useful HTTP API.</div>
			</div>
		</Layout>
	);
}
