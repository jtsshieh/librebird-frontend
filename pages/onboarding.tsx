import { Button, Checkbox, CircularProgress, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, FormControl, FormControlLabel, TextField } from '@material-ui/core';
import useSWR from 'swr';
import { Layout } from '../components';
import { DiscordAccount } from '../interfaces/Dashboard';
import { fetcher } from '../src/fetcher';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { green } from '@material-ui/core/colors';
import Link from 'next/link';
import { useFormStyles } from '../src/styles/form.styles';
import { useHelperStyles } from '../src/styles/helper.styles';

export default function Onboarding() {
	const onboarding = useSWR<Partial<DiscordAccount>>('/api/auth/onboarding', fetcher);
	const router = useRouter();

	useEffect(() => {
		if (onboarding.data && onboarding.error) router.push('/dashboard');
	}, []);

	const [username, setUsername] = useState<string>();
	const [agreed, setAgreed] = useState(false);

	const formStyles = useFormStyles();
	const helperStyles = useHelperStyles();

	return (
		<Layout
			title="Dashboard"
			description="Manage and overview your account, domains, mailboxes using the dashboard."
			author="Hiroyuki <weeb_hiroyuki@outlook.com>"
			keywords={['Librebird', 'open-source', 'e-mail', 'email', 'electronic mail', 'secure mail', 'private mail', 'email management']}
		>
			{!onboarding.data && !onboarding.error
				? <div className={helperStyles.centre}><CircularProgress size={100} /></div>
				: <Dialog open>
					<DialogTitle>Onboarding</DialogTitle>
					<DialogContent>
						<DialogContentText>
							Hey, <strong>{onboarding.data.username}#{onboarding.data.discriminator}</strong>! Please fill out the requested information below to get started.
						</DialogContentText>

						<FormControl className={formStyles.root}>
							<TextField
								autoFocus
								label="Username"
								type="text"
								variant="outlined"
								value={username}
								onChange={(e) => {
									setUsername(e.target.value.toLowerCase());
								}}
								fullWidth
								required
							/>

							<TextField
								autoFocus
								label="Email Address"
								type="email"
								variant="outlined"
								value={onboarding.data.email}
								disabled
								fullWidth
								required
							/>

							<FormControlLabel
								control={<Checkbox
									color="primary"
									checked={agreed}
									onChange={(e) => {
										setAgreed(e.target.checked);
									}} />}
								label={<>I agree to the <Link href="/terms">Terms of Service</Link> and <Link href="/privacy">Privacy Policy</Link>.</>}
							/>
						</FormControl>
					</DialogContent>
					<DialogActions>
						<Button variant="contained" style={{ backgroundColor: green[300] }} disabled={!(agreed && username)}>Continue</Button>
					</DialogActions>
				</Dialog>
			}
		</Layout>
	);
}
