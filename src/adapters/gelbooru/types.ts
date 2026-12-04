import type { BooruCreationOptions } from '../../types/adapters';
import type { ValuesOf } from '../../types/util';
import type { Gelbooru } from './client';
import type { GelbooruPostDto, GelbooruTagDto } from './dto';

export interface GelbooruOptions
	extends BooruCreationOptions<Gelbooru, GelbooruPostDto, GelbooruTagDto> {
	/**User-Agent string passed to API requests.*/
	userAgent?: string;
}

export interface GelbooruCredentials {
	apiKey: string;
	userId: string;
}

export interface GelbooruSearchOptions {
	/**The page number.*/
	pid?: number;
	/**Change ID of the post. This is in Unix time so there are likely others with the same value if updated at the same time.*/
	cid?: number | Date;
}

export interface GelbooruPostExtra {
	md5?: string;
	directory?: string;
	imageName: string;
	parentId?: number;
	change: Date;
	ownerName?: string;
	status: GelbooruPostStatus;
	postLocked: boolean;
}

export const GelbooruPostStatuses = {
	ACTIVE: 'active',
	PENDING: 'pending',
	DELETED: 'deleted',
	FLAGGED: 'flagged',
} as const;
export type GelbooruPostStatus = ValuesOf<typeof GelbooruPostStatuses>;

export const GelbooruPostRatings = {
	GENERAL: 'general',
	SENSITIVE: 'sensitive',
	QUESTIONABLE: 'questionable',
	EXPLICIT: 'explicit',
} as const;
export type GelbooruPostRating = ValuesOf<typeof GelbooruPostRatings>;

export const GelbooruTagTypes = {
	GENERAL: 0,
	ARTIST: 1,
	UNKNOWN: 2,
	COPYRIGHT: 3,
	CHARACTER: 4,
	METADATA: 5,
	DEPRECATED: 6,
} as const satisfies Record<string, number>;
export type GelbooruTagType = ValuesOf<typeof GelbooruTagTypes>;
