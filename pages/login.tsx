import { Layout } from '../components';
import { Button } from '@material-ui/core';
import { FaDiscord } from 'react-icons/fa';
import { helperStyles } from '../src/styles/helper.styles';
import { loginStyles } from '../src/styles/login.styles';
import { api } from '../src/api';
import Link from 'next/link';

export default function Login() {
	return <Layout
		title="Login"
		description="Login to access your Librebird Dashboard"
		author="Hiroyuki <weeb_hiroyuki@outlook.com>"
		keywords={['Librebird', 'open-source', 'e-mail', 'email', 'electronic mail', 'secure mail', 'private mail', 'email management']}
		nav
		fullHeight
	>
		<div css={[helperStyles.fullHeight, loginStyles.container]}>
			<Link href={api.url('auth')}>
				<Button variant="outlined" size="large" startIcon={<FaDiscord />}>
				Login with Discord
				</Button>
			</Link>
		</div>
	</Layout>;
}
