import { AppBar, Button, Toolbar } from '@material-ui/core';
import Link from 'next/link';
import { navbarStyles } from '../styles/navbar.styles';
import { useLogin } from '../hooks/useLogin';
import { useUser } from '../hooks/useUser';

export default function Navbar() {
	const { start } = useLogin();
	const user = useUser();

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

				<Button onClick={start} variant="contained">Login</Button>
			</Toolbar>
		</AppBar>
	);
}
