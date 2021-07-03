import Link from 'next/link';
import { Layout } from '../components';
import { Button, Container, Paper } from '@material-ui/core';
import { FaFolderOpen, FaGavel, FaLock, FaKey } from 'react-icons/fa';
import { MdSettings } from 'react-icons/md';
import { IoMdSpeedometer } from 'react-icons/io';
import { homeStyles } from '../src/styles/home.styles';
import { helperStyles } from '../src/styles/helper.styles';
import { createGridStyles } from '../src/styles/grid.styles';
import { Component } from 'react';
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
				<ContentWrapper />
				<FeatureBox />
			</Container>
			<hr />
			<Conclusion />
		</Layout>
	);
}

function ContentWrapper() {
	return 	<div css={homeStyles.contentWrapper.container}>
		<div css={homeStyles.contentWrapper.heading}>
			Introducing <span css={homeStyles.contentWrapper.librebird}>Librebird</span>,
		</div>
		<div css={[homeStyles.contentWrapper.subtext, helperStyles.paragraph]}>
			Librebird provides a fully-featured mail server and an administrative interface for <span css={homeStyles.contentWrapper.highlight}>efficiently</span> and <span css={homeStyles.contentWrapper.highlight}>reliably</span> managing inboxes, quotas, and domains.
		</div>
		<div css={homeStyles.buttons}>
			<Link href="https://gitlab.com/rubellite/librebird/container">
				<Button variant="outlined">Get Started</Button>
			</Link>
		</div>
	</div>;
}

function FeatureBox() {
	return <div css={homeStyles.featureBox.container}>
		<div css={gridStyles.container}>
			<FeatureBoxItem icon={FaLock} heading="Secure">
				Your information and data is always secure, during transit, and when at rest.
			</FeatureBoxItem>

			<FeatureBoxItem icon={FaKey} heading="Private">
				Sleep soundly knowing that your data is encrypted with your individual, unique cryptographic keypairs.
			</FeatureBoxItem>

			<FeatureBoxItem icon={IoMdSpeedometer} heading="Efficient">
				Librebird is optimised to use minimal resources and bandwidth while being fast and reliable.
			</FeatureBoxItem>

			<FeatureBoxItem icon={FaFolderOpen} heading="Audit">
				Keep track of important events that occur with detailed logging and alerts.
			</FeatureBoxItem>

			<FeatureBoxItem icon={FaGavel} heading="Moderate">
				Reinforce guidelines and limits with granular control over accounts, mailboxes, and domains.
			</FeatureBoxItem>

			<FeatureBoxItem icon={MdSettings} heading="Configure">
				Customise and configure to your own preference. The sky is the limit.
			</FeatureBoxItem>

		</div>
	</div>;
}

interface FeatureBoxItemProps {
	icon: (props: unknown) => JSX.Element;
	heading: string;
	children: string;
}

function FeatureBoxItem({ icon, heading, children }: FeatureBoxItemProps) {
	const IconElement = icon;
	return <Paper css={[gridStyles.item, homeStyles.featureBox.paper]}>
		<div css={homeStyles.featureBox.heading}>
			<IconElement css={helperStyles.icon} /> {heading}
		</div>

		<p css={helperStyles.paragraph}>{children}</p>
	</Paper>;
}

function Conclusion() {
	return 	<div css={[helperStyles.centre, helperStyles.paragraph]}>
		<div css={homeStyles.conclusion.heading}>Unify and streamline your communications architecture.</div>
		<div css={homeStyles.conclusion.subheading}>Integrate your systems and backends with Librebird via a reliable and useful HTTP API.</div>
	</div>;
}
