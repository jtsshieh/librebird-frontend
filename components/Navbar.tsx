import { AppBar, Toolbar } from '@material-ui/core';
import Link from 'next/link';
import { navbarStyles } from '../src/styles/navbar.styles';

export default function Navbar() {
	return (
		<div css={navbarStyles.root}>
			<AppBar position="static" color="secondary">
				<Toolbar>
					<div css={navbarStyles.bannerBox}>
						<Link href="/">
							<img src="/banner.png" css={navbarStyles.banner} />
						</Link>
					</div>
				</Toolbar>
			</AppBar>
		</div>
	);
}
