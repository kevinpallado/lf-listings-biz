import Image from 'next/image';

import { Button } from '@/components/ui/button';
import { formatCommission, formatPrice, hasValue } from '@/lib/format';
import BrandMark from '@/public/londonfoster-mark-light.png';
import type { Property } from '@/types/property';

type CoopPanelProps = {
    data: Property;
    showCommission: boolean;
    coopDetailsHref: string | null;
};

export default function CoopPanel({ data, showCommission, coopDetailsHref }: CoopPanelProps) {
    const price = formatPrice(data.ListPrice);
    const commission = formatCommission(data.CommissionType, data.CommissionAmount);

    // Back-office entries override the MLS feed's agent fields.
    const agent = {
        name: data.BackOfficeAddedBy || data.ListAgentFullName,
        office: data.AgentBrokerOffice || data.ListOfficeName,
        phone: data.AgentContactNumber || data.ListAgentPreferredPhone,
        email: data.AgentEmail || data.ListAgentEmail,
        image: data.AgentImage
    };

    return (
        <div className="bg-fog border-brand rounded-b-md border-t-[3px]">
            <section aria-labelledby="coop-heading" className="p-5 sm:p-6">
                <h2 id="coop-heading" className="sr-only">
                    Price and buyer broker compensation
                </h2>

                <dl className="space-y-5">
                    <div>
                        <dt className="text-meta text-ink-soft">List price</dt>
                        <dd className="text-figure mt-1 font-semibold tracking-tight">{price ?? 'Price on request'}</dd>
                    </div>

                    {showCommission && (
                        <div>
                            <dt className="text-meta text-ink-soft">Buyer broker compensation</dt>
                            {commission ? (
                                <dd className="mt-1">
                                    <span className="text-figure text-brass-ink font-semibold tracking-tight">
                                        {commission.figure}
                                    </span>
                                    {commission.basis && <span className="text-meta text-ink-soft ml-2">{commission.basis}</span>}
                                </dd>
                            ) : (
                                <dd className="text-body mt-1">Not provided. Contact the listing agent.</dd>
                            )}
                        </div>
                    )}
                </dl>

                {showCommission && hasValue(data.CompensationAgreementLink) && (
                    <Button asChild variant="outline" className="mt-5 w-full">
                        <a href={data.CompensationAgreementLink!} target="_blank" rel="noopener noreferrer">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                <path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14" />
                            </svg>
                            Download compensation agreement
                        </a>
                    </Button>
                )}

                {!showCommission && coopDetailsHref && (
                    <p className="text-body mt-5">
                        <a
                            href={coopDetailsHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-brand decoration-brand/30 hover:decoration-brand font-semibold underline underline-offset-4">
                            See buyer broker cooperation details
                        </a>
                    </p>
                )}
            </section>

            <section aria-labelledby="agent-heading" className="border-rule border-t p-5 sm:p-6">
                <h2 id="agent-heading" className="text-meta text-ink-soft">
                    Listing agent
                </h2>
                <div className="mt-3 flex items-center gap-4">
                    {agent.image ? (
                        <Image
                            src={agent.image}
                            alt={agent.name ?? 'Listing agent'}
                            width={112}
                            height={112}
                            className="size-14 shrink-0 rounded-md object-cover"
                        />
                    ) : (
                        // No agent photo: show the brand mark on a navy tile.
                        <span className="bg-ink flex size-14 shrink-0 items-center justify-center rounded-md">
                            <Image src={BrandMark} alt="" className="h-7 w-auto" />
                        </span>
                    )}
                    <div className="min-w-0">
                        {agent.name && <p className="text-lead font-semibold">{agent.name}</p>}
                        {agent.office && <p className="text-meta text-ink-soft">{agent.office}</p>}
                    </div>
                </div>

                {(agent.phone || agent.email) && (
                    <div className="mt-5 grid grid-cols-1 gap-2">
                        {agent.phone && (
                            <Button asChild>
                                <a href={`tel:${agent.phone.replace(/[^\d+]/g, '')}`}>Call {agent.phone}</a>
                            </Button>
                        )}
                        {agent.email && (
                            <Button asChild variant="outline" className="min-w-0">
                                <a href={`mailto:${agent.email}?subject=${encodeURIComponent(data.UnparsedAddress)}`}>
                                    <span className="truncate">Email {agent.email.toLowerCase()}</span>
                                </a>
                            </Button>
                        )}
                    </div>
                )}
            </section>

            <p className="text-meta text-ink-soft border-rule border-t px-5 py-4 sm:px-6">
                Information is believed to be accurate but not guaranteed.
            </p>
        </div>
    );
}
