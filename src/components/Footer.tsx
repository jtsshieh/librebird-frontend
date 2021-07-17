/* This file is a part of Librebird.
 *
 * Copyright (C) 2021 Rahul Kissoon <weeb_hiroyuki@outlook.com>, Justin Shieh <jtsshieh@outlook.com>
 *
 * Librebird is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * Librebird is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS for a particular purpose.  See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * with Librebird.  If not, see <https://www.gnu.org/licenses/>.
 */

import { Typography } from '@material-ui/core';
import Link from 'next/link';
import { FaDiscord, FaGitlab, FaInfoCircle, FaListUl, FaLock, FaSpaceShuttle } from 'react-icons/fa';
import { footerStyles } from '../styles/footer.styles';
import { helperStyles } from '../styles/helper.styles';

export default function Footer() {
	return (
		<footer css={footerStyles.footer}>
			<div css={footerStyles.section}>
				<div css={footerStyles.gridContainer}>
					<div>
						<Typography variant="h3" css={footerStyles.header}><FaSpaceShuttle css={helperStyles.svgIcon} /> Mission</Typography>
						<Typography variant="body1">Join us in building a <strong>foundation</strong> that <strong>protects privacy</strong>, starting with email. We're committed to actively developing and widely distributing open-source private, reliable and productive tools to enhance and engage communication systems.</Typography>
					</div>

					<div>
						<Typography variant="h3" css={footerStyles.header}><FaInfoCircle css={helperStyles.svgIcon} /> About</Typography>
						<Typography variant="body1">Team Rubellite is a non-profit organisation centred on building, maintaining, and operating decentralised open-source software and products for communities and users around the globe.</Typography>
					</div>

					<div>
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
