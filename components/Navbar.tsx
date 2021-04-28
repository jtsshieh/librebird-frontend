import { AppBar, Toolbar } from '@material-ui/core';
import styles from '../styles/Navbar.module.css';

export default function Navbar() {
  return (
    <div className={styles.root}>
      <AppBar position="static">
        <Toolbar>
          <div className={styles.bannerBox}>
            <img src="/banner.png" className={styles.banner} />
          </div>
        </Toolbar>
      </AppBar>
    </div>
  );
}
