import { CircularProgress } from '@material-ui/core';
import useSWR from 'swr';
import { Layout } from '../components';
import { Self } from '../interfaces/Dashboard';
import { fetcher } from '../src/fetcher';
import { useRouter } from 'next/router';
import { useHelperStyles } from '../src/styles/helper.styles';

export default function Dashboard() {
	const self = useSWR<Self>('/api/accounts/self', fetcher);

	if (self.error) {
		const router = useRouter();
		router.push('/api/auth/login');
	}

	const helperStyles = useHelperStyles();

	return (
		<Layout
			title="Dashboard"
			description="Manage and overview your account, domains, mailboxes using the dashboard."
			author="Hiroyuki <weeb_hiroyuki@outlook.com>"
			keywords={['Librebird', 'open-source', 'e-mail', 'email', 'electronic mail', 'secure mail', 'private mail', 'email management']}
			nav={true}
		>
			{!self.data && <div className={helperStyles.centre}><CircularProgress size={100} /></div>}
		</Layout>
	);
}
