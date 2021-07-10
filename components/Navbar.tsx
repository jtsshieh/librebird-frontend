import { AppBar, Toolbar } from '@material-ui/core';
import Link from 'next/link';
import { navbarStyles } from '../src/styles/navbar.styles';

export default function Navbar() {
	return (
		<AppBar position="static" color="secondary" css={navbarStyles.root}>
			<Toolbar>
				<div css={navbarStyles.bannerBox}>
					<Link href="/">
						<a>
							<img alt="Librebird Banner"
								src="/banner.png"
								css={navbarStyles.banner} />
						</a>
					</Link>
				</div>
			</Toolbar>
		</AppBar>
	);
}
