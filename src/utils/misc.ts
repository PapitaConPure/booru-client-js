import { InvalidDateError, InvalidUrlError } from '../errors/misc';

/**@see {@link https://stackoverflow.com/a/2450976}*/
export function shuffleArray<T>(array: T[]): void {
	let currentIndex = array.length;

	while (currentIndex !== 0) {
		const randomIndex = Math.floor(Math.random() * currentIndex);
		currentIndex--;

		[array[currentIndex], array[randomIndex]] = [
			array[randomIndex] as T,
			array[currentIndex] as T,
		];
	}
}

export function* chunk<T>(arr: T[], size: number): Generator<T[]> {
	for (let i = 0; i < arr.length; i += size) yield arr.slice(i, i + size);
}

export function stringify(value: unknown) {
	try {
		return JSON.stringify(value, null, 2);
	} catch {
		return `${value}`;
	}
}

export function getSourceUrls(source: string): string[] {
	if (!source) return [];

	const sourceMatches = source.matchAll(
		/(http:\/\/|https:\/\/)(www\.)?(([a-zA-Z0-9-])+\.){1,4}([a-zA-Z]){2,6}(\/([a-zA-Z-_/.0-9#:?=&;,]*)?)?/g,
	);
	if (sourceMatches == null) return [];

	return [...sourceMatches].flatMap((sourceMatch) =>
		sourceMatch[0].split(',').filter((sourceMatch) => sourceMatch),
	);
}

/**
 * Parses an URL from the specified `value` intended for the named `field`.
 * @returns The parsed URL.
 * @throws {InvalidUrlError} If the URL is not valid.
 */
export function parseUrlForField(field: string, value: string): URL {
	try {
		return new URL(value);
	} catch {
		throw new InvalidUrlError(field, value);
	}
}

/**
 * Parses a Date from the specified `value` intended for the named `field`.
 * @returns The parsed Date.
 * @throws {InvalidDateError} If the Date is not valid.
 */
export function parseValidDate(field: string, value: Date | string | number): Date {
	const date = new Date(value);

	if (Number.isNaN(date.getTime())) throw new InvalidDateError(field, value);

	return date;
}

export const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const fromUnix = (timestamp: number) => new Date(timestamp * 1000);

export const toUnix = (date: Date | number) => Math.floor(+date / 1000);
