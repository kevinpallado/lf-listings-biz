import { cn } from '@/lib/utils';

export type Fact = {
    label: string;
    value: string | null;
    /** Long free-text values (feature lists) take the full row. */
    wide?: boolean;
};

export default function FactList({ facts }: { facts: Fact[] }) {
    if (facts.length === 0) return null;

    return (
        <dl className="border-rule grid border-b sm:grid-cols-2 sm:gap-x-10">
            {facts.map((fact) => (
                <div key={fact.label} className={cn('border-rule border-t py-3.5', fact.wide && 'sm:col-span-2')}>
                    <dt className="text-meta text-ink-soft">{fact.label}</dt>
                    <dd className="text-body mt-0.5">{fact.value}</dd>
                </div>
            ))}
        </dl>
    );
}
