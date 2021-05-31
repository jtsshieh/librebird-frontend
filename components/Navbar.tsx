import { AppBar, Toolbar } from '@material-ui/core';
import Link from 'next/link';
import { useNavbarStyles } from '../src/styles/navbar.styles';

export default function Navbar() {
	const styles = useNavbarStyles();

	return (
		<div className={styles.root}>
			<AppBar position="static" color="secondary">
				<Toolbar>
					<div className={styles.bannerBox}>
						<Link href="/">
							<img src="/banner.png" className={styles.banner} />
						</Link>
					</div>
				</Toolbar>
			</AppBar>
		</div>
	);
}
