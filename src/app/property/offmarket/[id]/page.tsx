import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import ListingView from '@/components/listing/listing-view';
import { formatAddress } from '@/lib/format';
import { getOffMarketListing } from '@/lib/listings';

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params;
    const data = await getOffMarketListing(id);
    return { title: data ? `${formatAddress(data.UnparsedAddress)} | LondonFoster` : 'Listing not found | LondonFoster' };
}

export default async function Page({ params }: Props) {
    const { id } = await params;
    const data = await getOffMarketListing(id);
    if (!data) notFound();

    const bizUrl = process.env.BIZ_URL;
    return <ListingView data={data} isOffMarket coopDetailsHref={bizUrl ? `${bizUrl}/offmarket/${id}` : null} />;
}
