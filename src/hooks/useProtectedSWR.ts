import useSWR from 'swr';
import { api } from '../api';

export const useProtectedSWR = <Data = any, Error = any>(path: string) =>
	useSWR<Data, Error>(
		path,
		(url) => api.get(url, { authorize: true })
			.then((res) => res.body),
	);
