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

export const api = {
	baseUrl: process.env.NEXT_PUBLIC_API_URL,

	url(url: string, forceFull?: boolean) {
		return `${typeof window === 'undefined' || forceFull ? api.baseUrl : '/api'}/${url}`;
	},

	async fetch(method: string, url: string, options?: FetchOptions) {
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

	get(url: string, options?: Omit<FetchOptions, 'body'>) {
		return api.fetch('GET', url, options);
	},

	post(url: string, body?: Record<string, unknown>) {
		return api.fetch('POST', url, { body });
	},

	delete(url: string) {
		return api.fetch('DELETE', url);
	},
};
