import type { PostMapper } from '../mappers/post-mapper';
import type { TagMapper } from '../mappers/tag-mapper';
import type { FetchFn } from '../utils/endpoint';
import type { AnyBooru } from './booru';

export interface BooruCreationOptions<TBooru extends AnyBooru, TPostDto, TTagDto> {
	/**Mapper used to transform Konachan post DTOs into {@link Post} domain entities.*/
	postMapper?: PostMapper<TPostDto, TBooru>;
	/**Mapper used to transform Danbooru tag DTOs into {@link Tag} domain entities.*/
	tagMapper?: TagMapper<TTagDto>;
	/**Fetch implementation used for API requests.*/
	fetchFn?: FetchFn;
}
