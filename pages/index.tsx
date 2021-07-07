import Link from 'next/link';
import { Layout } from '../components';
import { Button, Container, Paper, Typography } from '@material-ui/core';
import { FaFolderOpen, FaGavel, FaLock, FaKey } from 'react-icons/fa';
import { MdSettings } from 'react-icons/md';
import { IoMdSpeedometer } from 'react-icons/io';
import { homeStyles } from '../src/styles/home.styles';
import { helperStyles } from '../src/styles/helper.styles';
import { createGridStyles } from '../src/styles/grid.styles';
import { useCallback } from 'react';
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
			<div css={helperStyles.fullHeight}>
				<Container>
					<ContentWrapper />
					<FeatureBox />
				</Container>
				<hr />
				<Conclusion />
			</div>
		</Layout>
	);
}

function ContentWrapper() {
	return <div css={homeStyles.contentWrapper.container}>
		<Typography variant="h1">
			Introducing <span css={homeStyles.contentWrapper.librebird}>Librebird</span>,
		</Typography>
		<Typography variant="subtitle1" css={homeStyles.contentWrapper.subtext}>
			Librebird provides a fully-featured mail server and an administrative interface for <span css={homeStyles.contentWrapper.highlight}>efficiently</span> and <span css={homeStyles.contentWrapper.highlight}>reliably</span> managing inboxes, quotas, and domains.
		</Typography>
		<div>
			<Link href="https://gitlab.com/rubellite/librebird/container">
				<Button variant="outlined">Get Started</Button>
			</Link>
		</div>
	</div>;
}

function FeatureBox() {
	interface ItemProps {
		icon: (props: unknown) => JSX.Element;
		heading: string;
		children: string;
	}

	const Item = useCallback(function ({ icon, heading, children }: ItemProps) {
		const IconElement = icon;
		return <Paper css={[gridStyles.item, homeStyles.featureBox.card]}>
			<Typography variant="h4">
				<IconElement css={helperStyles.icon} /> {heading}
			</Typography>

			<Typography variant="body1">{children}</Typography>
		</Paper>;
	}, []);

	return <div css={homeStyles.featureBox.container}>
		<div css={gridStyles.container}>
			<Item icon={FaLock} heading="Secure">
				Your information and data is always secure, during transit, and when at rest.
			</Item>

			<Item icon={FaKey} heading="Private">
				Sleep soundly knowing that your data is encrypted with your individual, unique cryptographic keypairs.
			</Item>

			<Item icon={IoMdSpeedometer} heading="Efficient">
				Librebird is optimized to use minimal resources and bandwidth while being fast and reliable.
			</Item>

			<Item icon={FaFolderOpen} heading="Audit">
				Keep track of important events that occur with detailed logging and alerts.
			</Item>

			<Item icon={FaGavel} heading="Moderate">
				Reinforce guidelines and limits with granular control over accounts, mailboxes, and domains.
			</Item>

			<Item icon={MdSettings} heading="Configure">
				Customize and configure to your own preference. The sky is the limit.
			</Item>
		</div>
	</div>;
}


function Conclusion() {
	return <div css={[helperStyles.centre]}>
		<Typography variant="h3">Unify and streamline your communications architecture.</Typography>
		<Typography variant="h4">Integrate your systems and backends with Librebird via a reliable and useful HTTP API.</Typography>
	</div>;
}
