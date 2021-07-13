import { Layout } from '../components';
import { Button } from '@material-ui/core';
import { FaDiscord } from 'react-icons/fa';
import { helperStyles } from '../src/styles/helper.styles';
import { loginStyles } from '../src/styles/login.styles';
import { useLogin } from '../src/hooks/useLogin';

export default function Login() {
	const { start } = useLogin();

	return <Layout
		title="Login"
		description="Login to access your Librebird Dashboard"
		author="Hiroyuki <weeb_hiroyuki@outlook.com>"
		keywords={['Librebird', 'open-source', 'e-mail', 'email', 'electronic mail', 'secure mail', 'private mail', 'email management']}
		nav
		fullHeight
	>
		<div css={[helperStyles.fullHeight, loginStyles.container]}>
			<Button variant="outlined" size="large" startIcon={<FaDiscord />} onClick={start}>
				Login with Discord
			</Button>
		</div>
	</Layout>;
}
