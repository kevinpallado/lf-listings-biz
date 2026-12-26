import { cache } from 'react';

import type { Property } from '@/types/property';

import { fetchAPI } from './fetch-api';

/** MLS listing. The route id is `<address-slug>_<listingKey>`. */
export const getListing = cache(async (id: string): Promise<Property | null> => {
    const key = id.split('_')[1];
    if (!key) return null;
    const response = await fetchAPI(`/listings/property/${encodeURIComponent(key)}`);
    return response?.data ?? null;
});

export const getOffMarketListing = cache(async (id: string): Promise<Property | null> => {
    const response = await fetchAPI(`/listings/property/offmarket/${encodeURIComponent(id)}`);
    return response?.data ?? null;
});
