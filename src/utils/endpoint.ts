import { type FetchResult, fetchExt } from './fetchExt';

export type FetchFn = typeof fetchExt;

export type QueryParameter =
	| number
	| string
	| boolean
	| null
	| undefined
	| readonly (string | number | boolean)[];

export interface Endpoint<TPossibleSchemas> {
	request<TSchema extends TPossibleSchemas>(
		params: Record<string, QueryParameter>,
		init?: RequestInit,
	): Promise<FetchResult<TSchema | undefined>>;
}

export function defineEndpoint<TSchema>(
	methodVerb: 'get' | 'post' | 'put' | 'patch' | 'delete',
	baseUrl: URL | string,
	defaultParams: Record<string, string> = {},
	endpointOptions: {
		fetchFn?: FetchFn;
		userAgent?: string;
	} = {},
): Endpoint<TSchema> {
	const { fetchFn = fetchExt, userAgent } = endpointOptions;
	const endpointURL = typeof baseUrl === 'string' ? new URL(baseUrl) : baseUrl;

	for (const [k, v] of Object.entries(defaultParams)) endpointURL.searchParams.set(k, v);

	return {
		async request<TSchema>(params: Record<string, unknown>, init: RequestInit = {}) {
			const searchUrl = new URL(endpointURL);

			for (const [name, value] of Object.entries(params))
				if (value !== undefined) searchUrl.searchParams.set(name, `${value}`);

			return fetchFn<TSchema>(searchUrl, {
				type: 'json',
				init: {
					method: methodVerb,
					signal: AbortSignal.timeout(10_000),
					headers: {
						'User-Agent': userAgent ?? 'Bun/1.4.3',
						'Accept': '*/*',
						'Accept-Encoding': 'gzip, deflate, br',
						'Connection': 'keep-alive',
					},
					...init,
				},
				validateStatus: (status) => status >= 200 && status < 300,
			});
		},
	};
}
