import type { BooruCreationOptions } from '../../types/adapters';
import type { DanbooruPostExtra } from '../danbooru/types';
import type { Konachan } from './client';
import type { KonachanPostDto, KonachanTagDto } from './dto';

export interface KonachanOptions
	extends BooruCreationOptions<Konachan, KonachanPostDto, KonachanTagDto> {
	/**User-Agent string passed to API requests.*/
	userAgent?: string;
}

export interface KonachanCredentials extends Record<string, never> {}

export interface KonachanSearchOptions {
	page?: number;
}

export interface KonachanPostExtra extends DanbooruPostExtra {}

export type KonachanPostRating = 's' | 'q' | 'e';
