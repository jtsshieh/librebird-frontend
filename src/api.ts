export class FetchError extends Error {
	constructor(message: string, public status: number, public error: any) {
		super(message);
	}
}

interface FetchOptions {
	body?: Record<string, unknown>;
	cookies?: string;
	authorize?: boolean;
}

interface FetchResponse<Body> {
	body: Body;
	headers: Headers;
	status: number;
}

export const api = {
	baseUrl: process.env.NEXT_PUBLIC_API_URL,

	url(url: string, forceFull?: boolean) {
		return `${typeof window === 'undefined' || forceFull ? api.baseUrl : '/api'}/${url}`;
	},

	async fetch<Body>(method: string, url: string, options?: FetchOptions): Promise<FetchResponse<Body>> {
		const headers = { 'content-type': 'application/json' };
		if (options.cookies) Object.assign(headers, { cookie: options.cookies });
		if (options.authorize) Object.assign(headers, { authorization: localStorage.getItem('authorization') });

		const response = await fetch(api.url(url), {
			method,
			body: JSON.stringify(options?.body),
			credentials: 'include',
			headers,
		});

		if (!response.ok) {
			const error = await response.json();
			throw new FetchError(error.message, response.status, error);
		}

		const body = response.headers.get('content-type')?.includes('application/json')
			? await response.json()
			: await response.text();

		return {
			body,
			headers: response.headers,
			status: response.status,
		};
	},

	get<Body>(url: string, options?: Omit<FetchOptions, 'body'>) {
		return createFetcher<Body>(() => api.fetch('GET', url, options));
	},

	post<Body>(url: string, body?: Record<string, unknown>) {
		return createFetcher<Body>(() => api.fetch('POST', url, { body }));
	},

	delete<Body>(url: string) {
		return createFetcher<Body>(() => api.fetch('DELETE', url));
	},
};

type Fetcher<Body> = Promise<FetchResponse<Body>> & {
	[Key in keyof FetchResponse<Body>]: () => Promise<FetchResponse<Body>[Key]>
};

function createFetcher<Body>(fetcher: () => Promise<FetchResponse<Body>>): Fetcher<Body> {
	return new Proxy({}, {
		get(target, prop: keyof FetchResponse<Body> | 'then') {
			if (prop === 'then') return Promise.resolve(fetcher);
			return fetcher().then((res) => res[prop]);
		},
	}) as Fetcher<Body>;
}
