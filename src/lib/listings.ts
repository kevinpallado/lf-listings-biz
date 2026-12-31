import { cache } from 'react';

import type { Property } from '@/types/property';

import { fetchAPI } from './fetch-api';

/** One listing by MLS ListingKey or off-market `{propertyId}_{parcel}`. */
const findListing = cache(async (id: string): Promise<Property | null> => {
    const response = await fetchAPI<{ data: Property }>(`/listings/${encodeURIComponent(id)}`);
    return response?.data ?? null;
});

/** MLS listing. The route id is `<mlsNumber>_<listingKey>_<address-slug>`. */
export async function getListing(id: string): Promise<Property | null> {
    const key = id.split('_')[1];
    return key ? findListing(key) : null;
}

/** Off-market listing. The route id is the API id. */
export async function getOffMarketListing(id: string): Promise<Property | null> {
    return findListing(id);
}
