const searchDelay = 200;

type LoaderOptions<Data> = {
	fetchFunction?: (query: string | undefined, signal: AbortSignal) => Promise<Data>;
	fetchUrl?: (query?: string) => string;
	fetchConfig?: RequestInit;
};

export const loadAsyncSelectOptions = async <Data>(
	{ fetchFunction, fetchUrl, fetchConfig }: LoaderOptions<Data>,
	query: string | undefined,
	signal: AbortSignal,
): Promise<Data | undefined> => {
	if (query) {
		await new Promise<void>((resolve) => setTimeout(resolve, searchDelay));
	}
	signal.throwIfAborted();

	if (fetchFunction) {
		const data = await fetchFunction(query, signal);
		signal.throwIfAborted();
		return data;
	}

	if (fetchUrl) {
		const response = await fetch(fetchUrl(query), { cache: 'no-cache', ...fetchConfig, signal });
		if (!response.ok) {
			throw new Error(`Could not load select options (HTTP ${response.status})`);
		}
		// SAFETY: The caller defines the endpoint response contract and can normalize it with getData.
		const data = (await response.json()) as Data;
		signal.throwIfAborted();
		return data;
	}

	return undefined;
};
