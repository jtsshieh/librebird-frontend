import { Typography, useMediaQuery, useTheme } from '@material-ui/core';
import Link from 'next/link';
import { FaDiscord, FaGitlab, FaInfoCircle, FaListUl, FaLock, FaSpaceShuttle } from 'react-icons/fa';
import { footerStyles } from '../src/styles/footer.styles';
import { helperStyles } from '../src/styles/helper.styles';
import { createGridStyles } from '../src/styles/grid.styles';
import { css } from '@emotion/react';

export default function Footer() {
	const theme = useTheme();
	const mobile = useMediaQuery(theme.breakpoints.up('xs'));
	const gridStyles = createGridStyles(mobile ? 12 : 1);
	return (
		<footer css={footerStyles.footer}>
			<div css={footerStyles.section}>
				<div css={gridStyles.container}>
					<div css={css({ gridColumn: 'span 5' })}>
						<Typography variant="h3" css={footerStyles.header}><FaSpaceShuttle css={helperStyles.svgIcon} /> Mission</Typography>
						<Typography variant="body1">Join us in building a <strong>foundation</strong> that <strong>protects privacy</strong>, starting with email. We're committed to actively developing and widely distributing open-source private, reliable and productive tools to enhance and engage communication systems.</Typography>
					</div>

					<div css={css({ gridColumn: 'span 4' })}>
						<Typography variant="h3" css={footerStyles.header}><FaInfoCircle css={helperStyles.svgIcon} /> About</Typography>
						<Typography variant="body1">Team Rubellite is a non-profit organisation centred on building, maintaining, and operating decentralised open-source software and products for communities and users around the globe.</Typography>
					</div>

					<div css={css({ gridColumn: 'span 3' })}>
						<Typography variant="h3" css={footerStyles.header}><FaListUl css={helperStyles.svgIcon} /> Resources</Typography>
						<ul css={footerStyles.list}>
							<Link href="https://gitlab.com/rubellite/librebird"><li><FaGitlab css={helperStyles.svgIcon} /> GitLab</li></Link>
							<Link href="https://discord.gg/nHf2hEZ8FV"><li><FaDiscord css={helperStyles.svgIcon} /> Discord</li></Link>
							<Link href="/security"><li><FaLock css={helperStyles.svgIcon} /> Security</li></Link>
						</ul>
					</div>
				</div>
			</div>

			<div css={footerStyles.copyright}>
				<Typography variant="body1">© 2021 Team Rubellite. All Rights Reserved.</Typography>
				<Typography variant="body1">
          By accessing or using this website, you agree to the <Link href="/terms">Terms of Service</Link> and <Link href="/privacy">Privacy Policy</Link>.
				</Typography>
			</div>
		</footer>
	);
}
