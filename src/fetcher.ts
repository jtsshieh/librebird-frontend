export const fetcher = (...args: [RequestInfo, RequestInit?]) => fetch(...args)
	.then(async (res) => {
		const data = await res.json();
		if (res.status >= 400 && res.status <= 599) throw data;
		return data;
	})
	.catch((error) => {
		throw error;
	});
