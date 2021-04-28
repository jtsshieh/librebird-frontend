import { Grid } from '@material-ui/core';
import Link from 'next/link';
import styles from '../styles/Footer.module.css';
import helpers from '../styles/Helpers.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.headerSection}>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={5}>
            <div className={styles.header}><i className="fas fa-space-shuttle" /> Mission</div>
            <p className={helpers.paragraph}>Join us in building a <strong>foundation</strong> that <strong>protects privacy</strong>, starting with email. We're committed to actively developing and widely distributing open-source private, reliable and productive tools to enhance and engage communication systems.</p>
          </Grid>

          <Grid item xs={12} sm={4}>
            <div className={styles.header}><i className="fas fa-info-circle" /> About</div>
            <p className={helpers.paragraph}>Team Rubellite is a non-profit organisation centred on building, maintaining, and operating decentralised open-source software and products for communities and users around the globe.</p>
          </Grid>

          <Grid item xs={12} sm={3}>
            <div className={styles.header}><i className="fas fa-list-ul" /> Resources</div>
            <ul className={`${styles.list} ${helpers.paragraph}`}>
              <li><Link href="https://gitlab.com/rubellite/librebird"><div className="link"><i className="fab fa-gitlab" /> GitLab</div></Link></li>
              <li><Link href="https://discord.gg/nHf2hEZ8FV"><div className="link"><i className="fab fa-discord" /> Discord server</div></Link></li>
              <li><Link href="/security"><div className="link"><i className="fas fa-lock" /> Security</div></Link></li>
            </ul>
          </Grid>
        </Grid>
      </div>

      <div className={`${styles.copyright} ${helpers.paragraph}`}>
        <div>© 2021 Team Rubellite. All Rights Reserved.</div>
        <div>
          By accessing or using this website, you agree to the <span className={styles.link}><Link href="/terms">Terms of Service</Link></span> and <span className={styles.link}><Link href="/privacy">Privacy Policy</Link></span>.<br />
          Licensed under the <span className={styles.link}><Link href="https://www.gnu.org/licenses/agpl-3.0.html">GNU Affero General Public License v3.0</Link>.</span>
        </div>
      </div>
    </footer>
  );
}
