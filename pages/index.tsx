import Head from 'next/head';
import Link from 'next/link';
import { Fragment } from 'react';
import { Footer, Navbar } from '../components';
import styles from '../styles/Home.module.css';
import helpers from '../styles/Helpers.module.css';
import { Button, Grid, Paper } from '@material-ui/core';
import { FolderOpen, Gavel, Lock, Settings, Speed, VpnKey } from '@material-ui/icons';

export default function Home() {
  return (
    <Fragment>
      <Head>
        <title>Librebird</title>
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <meta
          name="description"
          content="Librebird is a granularly configurable and incredibly powerful email management and administration solution."
        />
        <meta
          name="og:description"
          content="Librebird is a granularly configurable and incredibly powerful email management and administration solution."
        />
        <meta name="title" content="Librebird — soaring above and beyond" />
        <meta name="og:title" content="Librebird — soaring above and beyond" />
        <meta name="og:site_name" content="Librebird" />
        <meta name="og:image" content="https://static.rubellite.ml/librebird.png" />
        <meta name="theme-color" content="#6e9cff" />
        <meta name="keywords" content="Librebird, email, e-mail, mailbox, custom domain, email address" />
        <meta name="author" content="Librebird" />
        <meta name="robots" content="index, follow" />
        <link rel="shortcut icon" href="https://static.rubellite.ml/librebird.png" type="image/x-icon" />
        <script src="https://kit.fontawesome.com/9e891762c5.js" crossOrigin="anonymous" />
      </Head>

      <Fragment>
        <Navbar />

        <div className={styles.contentWrapper}>
          <div className={styles.heading}>Introducing <span className={styles.librebird}>Librebird</span>,</div>
          <div className={`${styles.subtext} ${helpers.paragraph}`}>
            Librebird provides a fully-featured mail server and an administrative interface for <span className={styles.highlight}>efficiently</span> and <span className={styles.highlight}>reliably</span> managing inboxes, quotas, and domains.
          </div>
          <div className={styles.buttons}>
            <Link href="https://gitlab.com/rubellite/librebird/container">
              <Button variant="outlined">Get Started</Button>
            </Link>
          </div>
        </div>

        <div className={styles.featureBox}>
          <Grid container spacing={3}>
            <Grid item sm={4}>
              <Paper className={styles.paper}>
                <div className={styles.heading}>
                  <Lock className="icon" /> Secure
                </div>

                <p className={helpers.paragraph}>Your information and data is always secure, during transit, and when at rest.</p>
              </Paper>
            </Grid>

            <Grid item sm={4}>
              <Paper className={styles.paper}>
                <div className={styles.heading}>
                  <VpnKey className="icon" /> Private
                </div>

                <p className={helpers.paragraph}>
                  Sleep soundly knowing that your data is encrypted with your individual, unique cryptographic keypairs.
                </p>
              </Paper>
            </Grid>

            <Grid item sm={4}>
              <Paper className={styles.paper}>
                <div className={styles.heading}>
                  <Speed className="icon" /> Efficient
                </div>

                <p className={helpers.paragraph}>
                  Librebird is optimised to use minimal resources and bandwidth while being fast and reliable.
                </p>
              </Paper>
            </Grid>

            <Grid item sm={4}>
              <Paper className={styles.paper}>
                <div className={styles.heading}>
                  <FolderOpen className="icon" /> Audit
                </div>

                <p className={helpers.paragraph}>Keep track of important events that occur with detailed logging and alerts.</p>
              </Paper>
            </Grid>

            <Grid item sm={4}>
              <Paper className={styles.paper}>
                <div className={styles.heading}>
                  <Gavel className="icon" /> Moderate
                </div>

                <p className={helpers.paragraph}>
                  Reinforce guidelines and limits with granular control over accounts, mailboxes, and domains.
                </p>
              </Paper>
            </Grid>

            <Grid item sm={4}>
              <Paper className={styles.paper}>
                <div className={styles.heading}>
                  <Settings className="icon" /> Configure
                </div>

                <p className={helpers.paragraph}>Customise and configure to your own preference. The sky is the limit.</p>
              </Paper>
            </Grid>
          </Grid>
        </div>

        <hr />
        <div className={`${styles.conclusion} ${helpers.paragraph}`}>
          <div className={styles.heading}>Unify and streamline your communications architecture.</div>
          <div className={styles.subheading}>Integrate your systems and backends with Librebird via a reliable and useful HTTP API.</div>
        </div>

        <Footer />
      </Fragment>
    </Fragment>
  );
}
