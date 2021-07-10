import { CircularProgress } from '@material-ui/core';
import { Layout } from '../components';
import { Self } from '../interfaces/Dashboard';
import { useRouter } from 'next/router';
import { helperStyles } from '../src/styles/helper.styles';
import { useProtectedSWR } from '../src/hooks/useProtectedSWR';
import { api } from '../src/api';

export default function Dashboard() {
	const { error, data } = useProtectedSWR<Self>('accounts/self');
	const router = useRouter();

	if (error) router.push(api.url('auth'));

	return (
		<Layout
			title="Dashboard"
			description="Manage and overview your account, domains, mailboxes using the dashboard."
			author="Hiroyuki <weeb_hiroyuki@outlook.com>"
			keywords={['Librebird', 'open-source', 'e-mail', 'email', 'electronic mail', 'secure mail', 'private mail', 'email management']}
			nav
		>
			{!data && <div css={helperStyles.centre}><CircularProgress size={100} /></div>}
		</Layout>
	);
}
