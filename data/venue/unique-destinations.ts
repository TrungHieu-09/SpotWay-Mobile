import type { PublicFloorMap, PublicSearchResult } from './types';

/** Prefer the store when both it and its linked POI are available as destinations. */
export function uniqueDestinations(destinations: PublicSearchResult[], maps: Record<string, PublicFloorMap>): PublicSearchResult[] {
  const storeIds = new Set(destinations.filter((item) => item.type === 'STORE').map((item) => item.id));
  const linkedPoiIds = new Set(
    Object.values(maps).flatMap((map) => map.stores.filter((store) => store.poiId && storeIds.has(store.id)).map((store) => store.poiId)),
  );
  return destinations.filter((item) => item.type !== 'POI' || !linkedPoiIds.has(item.id));
}
