import Footer from '@/components/footer';
import Header from '@/components/header';
import { formatAddress, formatDate, formatList, formatNumber, hasValue } from '@/lib/format';
import type { Property } from '@/types/property';

import CoopPanel from './coop-panel';
import FactList, { type Fact } from './fact-list';
import Gallery from './gallery';

type ListingViewProps = {
    data: Property;
    isOffMarket?: boolean;
    /** Shown in place of compensation details when SHOW_COMMISSION is off. */
    coopDetailsHref: string | null;
};

export default function ListingView({ data, isOffMarket = false, coopDetailsHref }: ListingViewProps) {
    const showCommission = process.env.SHOW_COMMISSION === 'true';
    const address = formatAddress(data.UnparsedAddress);
    const listedOn = formatDate(data.OnMarketDate);

    const specs = [
        { value: formatNumber(data.BedroomsTotal), unit: Number(data.BedroomsTotal) === 1 ? 'bed' : 'beds' },
        { value: formatBaths(data.BathroomsFull, data.BathroomsHalf), unit: 'baths' },
        { value: formatNumber(data.LivingArea), unit: 'sq ft' },
        { value: hasValue(data.YearBuilt) ? String(data.YearBuilt) : null, unit: 'Built', prefix: true }
    ].filter((spec) => spec.value);

    const facts: Fact[] = [
        { label: 'Property type', value: data.PropertyType ?? null },
        { label: 'Stories', value: formatNumber(data.StoriesTotal) },
        { label: 'Total building area', value: hasValue(data.BuildingAreaTotal) ? `${formatNumber(data.BuildingAreaTotal)} sq ft` : null },
        { label: 'Air conditioning', value: formatList(data.Cooling) },
        { label: 'Neighborhood', value: data.SubdivisionName ?? null },
        { label: 'Utilities', value: formatList(data.Utilities) },
        { label: 'Parking', value: formatList(data.ParkingFeatures), wide: true },
        { label: 'Interior features', value: formatList(data.InteriorFeatures), wide: true },
        { label: 'Exterior features', value: formatList(data.ExteriorFeatures), wide: true },
        { label: 'Association amenities', value: formatList(data.AssociationAmenities), wide: true }
    ].filter((fact) => fact.value);

    return (
        <>
            <Header />
            <main className="shell pt-5 sm:pt-8">
                <Gallery media={data.Media} address={address} />

                <div className="mt-8 grid grid-cols-1 gap-8 sm:mt-10 lg:grid-cols-[minmax(0,1fr)_23rem] lg:grid-rows-[auto_1fr] lg:gap-x-14 xl:gap-x-20">
                    <header className="lg:col-start-1 lg:row-start-1">
                        <div className="text-meta text-ink-soft flex flex-wrap items-center gap-x-4 gap-y-2">
                            {isOffMarket && (
                                <span className="border-brass text-brass-ink rounded-[3px] border px-2 py-0.5 font-semibold">Off-market</span>
                            )}
                            {!isOffMarket && data.ListingId && <span>MLS {data.ListingId}</span>}
                            {listedOn && <span>Listed {listedOn}</span>}
                        </div>

                        <h1 className="text-[2rem] leading-[1.08] font-semibold tracking-[-0.025em] text-balance sm:text-display mt-3 max-w-[24ch]">
                            {address}
                        </h1>

                        {specs.length > 0 && (
                            <ul className="text-lead mt-5 flex flex-wrap gap-x-5 gap-y-1 sm:gap-x-0">
                                {specs.map((spec) => (
                                    <li key={spec.unit} className="sm:border-rule sm:border-l sm:px-4 sm:first:border-l-0 sm:first:pl-0">
                                        {spec.prefix ? (
                                            <>
                                                <span className="text-ink-soft">{spec.unit} </span>
                                                <span className="font-semibold">{spec.value}</span>
                                            </>
                                        ) : (
                                            <>
                                                <span className="font-semibold">{spec.value}</span>
                                                <span className="text-ink-soft"> {spec.unit}</span>
                                            </>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </header>

                    <aside aria-label="Price, compensation and listing agent" className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
                        <div className="lg:sticky lg:top-6">
                            <CoopPanel data={data} showCommission={showCommission} coopDetailsHref={coopDetailsHref} />
                        </div>
                    </aside>

                    <div className="space-y-12 lg:col-start-1 lg:row-start-2">
                        {hasValue(data.PublicRemarks) && (
                            <section aria-labelledby="about-heading">
                                <h2 id="about-heading" className="text-lead font-semibold">
                                    About this property
                                </h2>
                                <p className="text-body text-ink/90 mt-3 max-w-[68ch] leading-[1.7] whitespace-pre-line">{data.PublicRemarks}</p>
                            </section>
                        )}

                        {facts.length > 0 && (
                            <section aria-labelledby="facts-heading">
                                <h2 id="facts-heading" className="text-lead mb-4 font-semibold">
                                    Property facts
                                </h2>
                                <FactList facts={facts} />
                            </section>
                        )}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}

function formatBaths(full: Property['BathroomsFull'], half: Property['BathroomsHalf']): string | null {
    const fullCount = Number(full) || 0;
    const halfCount = Number(half) || 0;
    if (!fullCount && !halfCount) return null;
    return String(fullCount + halfCount / 2);
}
