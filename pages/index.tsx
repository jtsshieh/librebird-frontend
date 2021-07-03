import Link from 'next/link';
import { Layout } from '../components';
import { Button, Container, Paper } from '@material-ui/core';
import { FaFolderOpen, FaGavel, FaLock, FaKey } from 'react-icons/fa';
import { MdSettings } from 'react-icons/md';
import { IoMdSpeedometer } from 'react-icons/io';
import { homeStyles } from '../src/styles/home.styles';
import { helperStyles } from '../src/styles/helper.styles';
import { createGridStyles } from '../src/styles/grid.styles';
const gridStyles = createGridStyles(3);

export default function Home() {
	return (
		<Layout
			title="Librebird"
			description="Librebird is a granularly configurable and powerful on-premise email management and administration solution."
			author="Hiroyuki <weeb_hiroyuki@outlook.com>"
			keywords={['Librebird', 'open-source', 'e-mail', 'email', 'electronic mail', 'secure mail', 'private mail', 'email management']}
			nav
			footer
		>
			<Container>
				<div css={homeStyles.contentWrapper.container}>
					<div css={homeStyles.contentWrapper.heading}>Introducing <span css={homeStyles.contentWrapper.librebird}>Librebird</span>,</div>
					<div css={[homeStyles.contentWrapper.subtext, helperStyles.paragraph]}>
						Librebird provides a fully-featured mail server and an administrative interface for <span css={homeStyles.contentWrapper.highlight}>efficiently</span> and <span css={homeStyles.contentWrapper.highlight}>reliably</span> managing inboxes, quotas, and domains.
					</div>
					<div css={homeStyles.buttons}>
						<Link href="https://gitlab.com/rubellite/librebird/container">
							<Button variant="outlined">Get Started</Button>
						</Link>
					</div>
				</div>

				<div css={homeStyles.featureBox.container}>
					<div css={gridStyles.container}>
						<Paper css={[gridStyles.item, homeStyles.paper]}>
							<div css={homeStyles.featureBox.heading}>
								<FaLock css={helperStyles.icon} /> Secure
							</div>

							<p css={helperStyles.paragraph}>Your information and data is always secure, during transit, and when at rest.</p>
						</Paper>

						<Paper css={[gridStyles.item, homeStyles.paper]}>
							<div css={homeStyles.featureBox.heading}>
								<FaKey css={helperStyles.icon} /> Private
							</div>

							<p css={helperStyles.paragraph}>Sleep soundly knowing that your data is encrypted with your individual, unique cryptographic keypairs.</p>
						</Paper>

						<Paper css={[gridStyles.item, homeStyles.paper]}>
							<div css={homeStyles.featureBox.heading}>
								<IoMdSpeedometer css={helperStyles.icon} /> Efficient
							</div>

							<p css={helperStyles.paragraph}>Librebird is optimised to use minimal resources and bandwidth while being fast and reliable.</p>
						</Paper>

						<Paper css={[gridStyles.item, homeStyles.paper]}>
							<div css={homeStyles.featureBox.heading}>
								<FaFolderOpen css={helperStyles.icon} /> Audit
							</div>

							<p css={helperStyles.paragraph}>Keep track of important events that occur with detailed logging and alerts.</p>
						</Paper>

						<Paper css={[gridStyles.item, homeStyles.paper]}>
							<div css={homeStyles.featureBox.heading}>
								<FaGavel css={helperStyles.icon} /> Moderate
							</div>

							<p css={helperStyles.paragraph}>Reinforce guidelines and limits with granular control over accounts, mailboxes, and domains.</p>
						</Paper>

						<Paper css={[gridStyles.item, homeStyles.paper]}>
							<div css={homeStyles.featureBox.heading}>
								<MdSettings css={helperStyles.icon} /> Configure
							</div>

							<p css={helperStyles.paragraph}>Customise and configure to your own preference. The sky is the limit.</p>
						</Paper>

					</div>
				</div>
			</Container>
			<hr />

			<div css={[homeStyles.conclusion.container, helperStyles.paragraph]}>
				<div css={homeStyles.conclusion.heading}>Unify and streamline your communications architecture.</div>
				<div css={homeStyles.conclusion.subheading}>Integrate your systems and backends with Librebird via a reliable and useful HTTP API.</div>
			</div>
		</Layout>
	);
}
