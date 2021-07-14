import { useUser } from '../../src/hooks/useUser';

export default function Dashboard() {
	const { user } = useUser();

	return <h1>Hello {JSON.stringify(user)}</h1>;
}
