import { Layout } from '../components';
import { useLegalStyles } from '../src/styles/legal.styles';
import Link from 'next/link';

export default function Privacy() {
	const styles = useLegalStyles();

	return (
		<Layout
			title="Privacy Policy"
			description="Your privacy and trust is important to us. Discover how we collect, process, and store your information and data, while respecting and upholding your privacy."
			author="Hiroyuki <weeb_hiroyuki@outlook.com>"
			keywords={['Librebird', 'open-source', 'e-mail', 'email', 'electronic mail', 'secure mail', 'private mail', 'email management', 'privacy', 'privacy policy']}
			nav={true}
			footer={true}
			container={true}
		>
			<div className={styles.heading} id="introduction">Privacy Policy</div>
			<div className={styles.body}>
				<p>
					Your privacy and trust is important to us. This Privacy Policy (hereafter referred to as "the Policy"), an extension of the <Link href="/terms">Terms of Service</Link>, describes and explains how we process, store, and use your data. We understand and acknowledge that you're trusting us with your information, so we don't at all intend to take it lightly.
					Your sensitive information remains personal and private, which we will not disclose except when deemed necessary by law, or with your prior consent. We promise not to ever sell, rent, or market your information.<br />
					We highly encourage you thoroughly read and review the Policy in its entirety to learn more and understand how we honour and uphold our commitments to you; an unconditional entitlement to privacy. The Policy was last revised on May 25th, 2021.
				</p>
				<hr />

				<div className={styles.subheading} id="information-we-collect">Information We Collect</div>
				<p>
					Information must be received or collected from you to operate, provision, provide, improve, support, and customise services and features to you, including when you access and interact with the Service.
					The types and categories of information we collect may vary depending on how you use the Service. We require certain information in order to deliver and provide the Service to you. We do not knowingly collect information from children under the age of thirteen (13).
				</p>
				<ul>
					<li><strong>Your Account Information.</strong> Your email address, IP address, authorisation credentials, and login timestamps are collected and stored. We use this information for authentication, trust, and identification utilities.</li>
					<li><strong>Discord.</strong> We utilise a third-party application, <Link href="https://discord.com">Discord</Link>, for authentication services when providing the Service to you. During registration, your Discord ID is collected and stored for uniquely identifying you. While using the Service, more Discord account information, including your Discord username, discriminator, and avatar URL may be logged. Information about your account may be shared with Discord, Inc.</li>
					<li><strong>Emails.</strong> All emails sent and received by any mailboxes you own are stored on our servers and infrastructure. The decrypted contents of emails and mailboxes encrypted by you are not readable or viewable by us. Regardless of encryption, we log email metadata for validating the integrity of reports and complaints we receive.</li>
					<li><strong>Timestamps.</strong> Upon interacting with the Service, and more specifically, our servers, detailed logs with accompanying timestamps may be recorded on our systems.</li>
					<li><strong>Cookies.</strong> Cookies are required for instantiating an authentication authorisation credentials for you. We do not utilise cookies for tracking you or personalising your experience.</li>
				</ul>
				<hr />

				<div className={styles.subheading} id="how-we-use-your-information">How We Use Information</div>
				<p>
					We assure you that information we collect and store is only used for legitimate purposes and reasons. Never will we share, monetise, market, rent, or sell your data. Your information will never be disclosed with third-parties or unauthorised persons or personnel without your prior consent.
					Your concern for the safety, security, and privacy of your data is completely reasonable and understandable. We have elaborated below on our standard usage of the information we collect from you and process.
				</p>
				<ul>
					<li><strong>Operation of the Service.</strong> In order to provide the Service to you optimally and functionally, we must collect, store, and process your data.</li>
					<li><strong>Research and Development.</strong> To assist with fundamental research, progression, and development to improve our quality of service to you, we may aggregate data.</li>
					<li><strong>Troubleshooting and Support.</strong> We may access account and technical usage information to troubleshooting and support to, and maintenance for you.</li>
					<li><strong>Security, Safety, and Integrity.</strong> In order to ensure that the Service is safe and secure for everyone, and that you follow the Terms of Service, we may collect email metadata, conduct account investigations based on reports, and share your information with both domestic and foreign legal authorities or entities if deemed necessary.</li>
					<li><strong>Communications.</strong> We may store your contact information (including but not limited to your email address, Discord ID) in order to send you important updates, notifications, and announcements regarding the Service. We do not send promotional or marketing emails.</li>
				</ul>
				<hr />

				<div className={styles.subheading} id="information-security">Information Security</div>
				<p>
					The security, integrity, and safety of your information is one of our first and foremost priorities. We strictly reinforce privileged and classified information access restrictions and guidelines internally, preventing your data from being misused, mishandled, or leaked. Only a small subset of trusted administrators have root authorisation on our systems, granting them unrestricted control of and access to your data.
					Our system's architecture and design follows key principles of the <Link href="https://www.nist.gov/publications/guidelines-electronic-mail-security">National Institute of Standards and Technology's Guidelines on Electronic Mail Security</Link>. Furthermore, we ensure that our servers, gateways, databases, APIs, and systems are equipped with adequate security and encryption.
					We forward infrastructure concerns, questions, and queries to our virtual infrastructure provider, <Link href="https://contabo.com">Contabo GmbH</Link>.
				</p>
				<hr />

				<div className={styles.subheading} id="data-erasure">Data Erasure</div>
				<div>
					As expressed in <Link href="https://www.gdpr.org/regulation/article-17.html">Article 17 of the General Data Protection Regulation</Link>, you have the right to erasure ("right to be forgotten"). At your request, we may remove and expunge your data from our systems on your behalf with undue delay. However, we may choose to deny your request at our discretion, as we see necessary, most often in accord with one of the listed circumstances or conditions below:
					<ul>
						<li><strong>Your account and its data are being withheld for investigation.</strong> If we plan to conduct an investigation on your account, to ensure your compliance with our Terms of Service, we may often reject your request to be forgotten.</li>
						<li><strong>Your information was requested by legal authorities.</strong> If legal authorities request your account information and data, and we're either legally obligated or choose to provide it to assist with legal or federal investigation, we will not delete your data until the request is resolved.</li>
						<li><strong>Your account is locked or frozen.</strong> Most likely, when your account is locked or frozen, we're in the process of investigating a report or abuse complaint we've received regarding your usage of the Service.</li>
					</ul>
				</div>
				<p>
					Your request to be forgotten may take up to 30 days to be fully processed. For security, functional, and integrity reasons, we will not delete your account's associated history, logs, personal identification number (PIN), and infractions. However, your emails, mailboxes, and domains will be fully erased from our systems.
					Data erasure requests may be initiated either by you via the Site, or by an administrator.
				</p>
			</div>
		</Layout>
	);
}
