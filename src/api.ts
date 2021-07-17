/* This file is a part of Librebird.
 *
 * Copyright (C) 2021 Rahul Kissoon <weeb_hiroyuki@outlook.com>, Justin Shieh <jtsshieh@outlook.com>
 *
 * Librebird is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * Librebird is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS for a particular purpose.  See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * with Librebird.  If not, see <https://www.gnu.org/licenses/>.
 */

export class FetchError extends Error {
	constructor(message: string, public status: number, public error: any) {
		super(message);
	}
}

interface FetchOptions {
	body?: Record<string, unknown>;
	cookies?: string;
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
		if (options?.cookies) Object.assign(headers, { cookie: options.cookies });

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
		return createFetcher<Body>(api.fetch('GET', url, options));
	},

	post<Body>(url: string, body?: Record<string, unknown>) {
		return createFetcher<Body>(api.fetch('POST', url, { body }));
	},

	delete<Body>(url: string) {
		return createFetcher<Body>(api.fetch('DELETE', url));
	},
};

type Fetcher<Body> = Promise<FetchResponse<Body>> & {
	[Key in keyof FetchResponse<Body>]: Promise<FetchResponse<Body>[Key]>
};

function createFetcher<Body>(response: Promise<FetchResponse<Body>>): Fetcher<Body> {
	return new Proxy(response, {
		get(target, prop: keyof FetchResponse<Body>) {
			console.log(prop);
			if (prop in target) {
				console.log(target[prop]);
				if (typeof target[prop] === 'function') return target[prop].bind(target);
				return target[prop];
			}
			return target.then((res) => res[prop]);
		},
	}) as Fetcher<Body>;
}
