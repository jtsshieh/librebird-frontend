import { useUser } from '../../hooks/useUser';
import { useEffect } from 'react';

export default function Dashboard() {
	const { user, userSocket } = useUser();

	useEffect(() => {
		const listener = (payload) => {
			console.log(payload);
		};

		userSocket.on('infraction', listener);
		return () => {
			userSocket.off('infraction', listener);
		};
	}, [userSocket]);

	return <h1>Hello {JSON.stringify(user)}</h1>;
}
