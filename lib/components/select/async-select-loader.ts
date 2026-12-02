import type { JSX } from 'react';
import { unescapeHTML } from '../../utilities';
import type { Primitive } from './shared';

export type IconValue = string | JSX.Element | null;

export interface RawAsyncItem {
	toString(): string;
}

export type AsyncFetchedData = RawAsyncItem[] | { items?: RawAsyncItem[]; jokes?: RawAsyncItem[] };

export const getDefaultAsyncSelectData = (data: AsyncFetchedData): RawAsyncItem[] => (Array.isArray(data) ? data : (data.items ?? data.jokes ?? []));
type RawItemValue = string | number | boolean | bigint | symbol | null | undefined | object;

export type AsyncSelectOption = {
	label: string;
	value: Primitive;
	metadata?: RawAsyncItem | null;
	meta?: RawAsyncItem | null;
	subtitle?: string;
	icon?: IconValue;
	className?: string;
};

export const getRawItemValue = (item: RawAsyncItem, key: string): RawItemValue => {
	// SAFETY: RawItemValue covers every JavaScript property value exposed by fetched items.
	const entries = Object.entries(item) as Array<[string, RawItemValue]>;

	return entries.find(([entryKey]) => entryKey === key)?.[1];
};

const setRawItemValue = <Value>(item: RawAsyncItem, key: string, value: Value): void => {
	Object.defineProperty(item, key, { configurable: true, enumerable: true, value, writable: true });
};

type OptionMapping = {
	getValue: (item: RawAsyncItem) => Primitive | undefined;
	getLabel: (item: RawAsyncItem) => string | undefined;
	getMeta?: (item: RawAsyncItem) => RawAsyncItem | null | undefined;
	getSubtitle?: (item: RawAsyncItem) => string | undefined;
	getIcon?: (item: RawAsyncItem) => IconValue;
	getGroup?: (item: RawAsyncItem) => string | undefined;
	groupKey?: string;
	extraItemProps?: string[];
};

export function mapAsyncSelectOptions(items: RawAsyncItem[], { getValue, getLabel, getMeta, getSubtitle, getIcon, getGroup, groupKey, extraItemProps }: OptionMapping) {
	return items.map((item, index) => {
		const id = getValue(item) ?? String(index);
		const optionLabel = unescapeHTML(getLabel(item) ?? '') ?? '';
		const entry: AsyncSelectOption = {
			...item,
			label: optionLabel,
			value: id,
		};

		if (getMeta) {
			const metadata = getMeta(item) ?? null;

			entry.metadata = metadata;
			entry.meta = metadata;
		}

		if (getSubtitle) {
			const optionSubtitle = unescapeHTML(getSubtitle(item) ?? '') ?? '';

			entry.subtitle = optionSubtitle || undefined;
		}

		if (getIcon) {
			entry.icon = getIcon(item);
		}

		if (getGroup) {
			setRawItemValue(entry, groupKey ?? '_group', getGroup(item));
		}

		if (extraItemProps?.length) {
			extraItemProps.forEach((propName) => {
				setRawItemValue(entry, propName, getRawItemValue(item, propName));
			});
		}

		return entry;
	});
}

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
