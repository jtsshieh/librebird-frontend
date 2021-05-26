import { AppBar, Toolbar } from '@material-ui/core';
import styles from '../styles/Navbar.module.css';
import Link from 'next/link';

export default function Navbar() {
	return (
		<div className={styles.root}>
			<AppBar position="static">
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
