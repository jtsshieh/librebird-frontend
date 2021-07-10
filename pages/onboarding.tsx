import {
	Button,
	Checkbox,
	FormControlLabel,
	Paper,
	TextField, Typography,
} from '@material-ui/core';
import { Layout } from '../components';
import { useRouter } from 'next/router';
import { FormEvent, useCallback, useState } from 'react';
import Link from 'next/link';
import { onboardingStyles as styles } from '../src/styles/onboarding.styles';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { api } from '../src/api';

export default function Onboarding(
	data: InferGetServerSidePropsType<typeof getServerSideProps>,
) {
	const router = useRouter();
	const [username, setUsername] = useState('');
	const [pin, setPin] = useState('');
	const [agreed, setAgreed] = useState(false);

	const onSubmit = useCallback((e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		api.post('auth/register', { username, pin })
			.then((res) => {
				localStorage.setItem('authorization', res.headers.get('authorization'));

				router.push('/dashboard');
			});
	}, [username, pin, router]);

	return (
		<Layout
			title="Onboarding"
			description="Manage and overview your account, domains, mailboxes using the dashboard."
			author="Hiroyuki <weeb_hiroyuki@outlook.com>"
			keywords={['Librebird', 'open-source', 'e-mail', 'email', 'electronic mail', 'secure mail', 'private mail', 'email management']}
		>
			<div css={styles.container}>
				<Paper css={styles.card}>
					<Typography variant="h1" align="center">Create an Account</Typography>
					<div css={styles.profileBox.container}>
						<img css={styles.profileBox.picture} src={data.avatarUrl} alt="Discord Profile Picture" />
						<div css={styles.profileBox.text.container}>
							<Typography variant="h2">{data.username}#{data.discriminator}</Typography>
							<Typography css={styles.profileBox.text.email}>{data.email}</Typography>
						</div>
					</div>
					<Typography css={styles.blurb}>
					Choose a short, but memorable username along with a PIN code that you can use for administrative action on your account.
					</Typography>
					<form onSubmit={onSubmit} css={styles.form.container}>
						<div css={styles.form.textFields}>
							<TextField
								autoFocus
								label="Username"
								type="text"
								variant="outlined"
								value={username}
								onChange={(e) => setUsername(e.target.value.toLowerCase())}
							/>

							<TextField
								label="PIN"
								type="password"
								variant="outlined"
								value={pin}
								onChange={(e) => setPin(e.target.value)}
							/>
						</div>

						<FormControlLabel
							control={
								<Checkbox color="primary"
									checked={agreed}
									onChange={(e) => setAgreed(e.target.checked)} />
							}
							label={<>I agree to the <Link href="/terms">Terms of Service</Link> and <Link href="/privacy">Privacy Policy</Link>.</>}
						/>
						<div css={styles.form.register}>
							<Button variant="outlined" disabled={!(agreed && username && pin)} type="submit">Register</Button>
						</div>
					</form>
				</Paper>
			</div>
		</Layout>
	);
}

export const getServerSideProps: GetServerSideProps<{
	username: string;
	discriminator: number;
	email: string;
	avatarUrl: string;
}> = async ({ req }) => {
	try {
		const data = await api.get('auth/onboarding', { cookies: req.headers.cookie });

		if (!data.body) return { redirect: { destination: '/', permanent: false } };

		const { username, discriminator, email, avatarUrl } = data.body;

		return {
			props: {
				username,
				discriminator,
				email,
				avatarUrl,
			},
		};
	} catch {
		return { redirect: { destination: '/login', permanent: false } };
	}
};
