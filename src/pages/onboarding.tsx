/* This file is a part of Librebird.
 *
 * Copyright (C) 2021 Rahul Kissoon <weeb_hiroyuki@outlook.com>, Justin Shieh <jtsshieh@outlook.com>
 *
 * Librebird is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * Librebird is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS for a particular purpose.  See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * with Librebird.  If not, see <https://www.gnu.org/licenses/>.
 */

import {
	Button,
	Checkbox,
	FormControlLabel,
	Paper,
	TextField, Typography,
} from '@material-ui/core';
import { useRouter } from 'next/router';
import { FormEvent, useCallback, useState } from 'react';
import Link from 'next/link';
import { onboardingStyles as styles } from '../styles/onboarding.styles';
import { GetServerSideProps, InferGetServerSidePropsType } from 'next';
import { api } from '../api';
import Layout from '../components/Layout';

interface User {
	username: string;
	discriminator: number;
	email: string;
	avatarUrl: string;
}

export default function Onboarding(data: InferGetServerSidePropsType<typeof getServerSideProps>) {
	const router = useRouter();
	const [username, setUsername] = useState('');
	const [pin, setPin] = useState('');
	const [agreed, setAgreed] = useState(false);

	const onSubmit = useCallback(async (ev: FormEvent) => {
		ev.preventDefault();
		await api.post(`auth/register?access_token=${router.query.access_token}`, { username, pin });
		router.push('/dashboard');
	}, [username, pin, router]);

	return (
		<Layout
			title="Onboarding"
			description="Create a new Librebird account."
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

export const getServerSideProps: GetServerSideProps<User> = async ({ query }) => {
	try {
		const accessToken = query.access_token;
		if (!accessToken) return { redirect: { destination: '/login', permanent: false } };

		const body = await api.get<User>(`auth/onboarding?access_token=${accessToken}`).body;

		const { username, discriminator, email, avatarUrl } = body;

		return {
			props: {
				username,
				discriminator,
				email,
				avatarUrl,
			},
		};
	} catch (error) {
		console.log(error);
		return { redirect: { destination: '/login', permanent: false } };
	}
};
