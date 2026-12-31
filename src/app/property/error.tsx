'use client';

import { Button } from '@/components/ui/button';

export default function ListingError({ retry }: { error: unknown; retry: () => void }) {
    return (
        <main className="flex min-h-dvh flex-col items-center justify-center gap-5 px-5 text-center">
            <h1 className="text-lead font-semibold">This listing is unavailable right now</h1>
            <p className="text-body text-ink-soft">Please try again shortly.</p>
            <Button onClick={() => retry()}>Try again</Button>
        </main>
    );
}
