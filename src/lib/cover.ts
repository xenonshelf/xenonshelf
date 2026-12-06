import type { Game } from '../types';

/** IGDB's renditions of a cover: `_2x` doubles a size for dense screens; 1080p fits the
    original into 1920 × 1080, about 800 px wide for a case cover. */
type IgdbSize = 'cover_small' | 'cover_small_2x' | 'cover_big' | 'cover_big_2x' | '1080p';

export function igdbCoverUrl(imageId: string, size: IgdbSize = 'cover_big') {
  return `https://images.igdb.com/igdb/image/upload/t_${size}/${imageId}.jpg`;
}

export function coverSrc(game: Pick<Game, 'coverUrl' | 'coverImageId'>) {
  if (game.coverUrl) return game.coverUrl;
  if (game.coverImageId) return igdbCoverUrl(game.coverImageId);
  return undefined;
}

/** The IGDB renditions to choose from by the width a cover is drawn at, so a case on the shelf
    of a dense screen, or the big one in a dialog, stays sharp. An own cover has just the one. */
export function coverSrcSet(game: Pick<Game, 'coverUrl' | 'coverImageId'>) {
  if (game.coverUrl || !game.coverImageId) return undefined;
  const id = game.coverImageId;
  return `${igdbCoverUrl(id)} 264w, ${igdbCoverUrl(id, 'cover_big_2x')} 528w, ${igdbCoverUrl(id, '1080p')} 800w`;
}

/** The cover as a CSS image, e.g. carried round onto the spine: twice the size on dense screens,
    the same file the case's front loads there. */
export function coverImage(game: Pick<Game, 'coverUrl' | 'coverImageId'>) {
  if (game.coverUrl) return `url("${game.coverUrl}")`;
  if (!game.coverImageId) return undefined;
  const id = game.coverImageId;
  return `image-set(url("${igdbCoverUrl(id)}") 1x, url("${igdbCoverUrl(id, 'cover_big_2x')}") 2x)`;
}
