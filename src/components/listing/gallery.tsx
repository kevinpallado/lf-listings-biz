'use client';

import { useCallback, useRef, useState } from 'react';

import Image from 'next/image';

import { cn } from '@/lib/utils';
import type { PropertyMedia } from '@/types/property';

type GalleryProps = {
    media: PropertyMedia[];
    address: string;
};

export default function Gallery({ media, address }: GalleryProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const touchStartX = useRef<number | null>(null);
    const [index, setIndex] = useState(0);

    const photos = media.filter((item) => item.MediaURL);
    const count = photos.length;

    const open = useCallback((at: number) => {
        setIndex(at);
        dialogRef.current?.showModal();
    }, []);

    const step = useCallback((delta: number) => setIndex((current) => (current + delta + count) % count), [count]);

    if (count === 0) {
        return (
            <div className="bg-fog text-ink-soft flex h-36 items-center justify-center rounded-lg sm:h-44">
                <p className="text-body">No photos for this listing yet.</p>
            </div>
        );
    }

    const alt = (at: number) => `${address}, photo ${at + 1} of ${count}`;

    // Lead photo plus up to four tiles on wide screens; fewer photos get a three-column layout.
    const tiles = count >= 5 ? photos.slice(1, 5) : photos.slice(1, 3);
    const columns = tiles.length === 0 ? 'md:grid-cols-1' : tiles.length <= 2 ? 'md:grid-cols-3' : 'md:grid-cols-4';

    return (
        <>
            <div className={cn('relative grid gap-1 overflow-hidden rounded-lg md:h-[30rem] md:grid-rows-2', columns)}>
                <button
                    type="button"
                    onClick={() => open(0)}
                    className={cn(
                        'group relative aspect-[4/3] overflow-hidden md:aspect-auto md:row-span-2',
                        tiles.length > 0 && 'md:col-span-2'
                    )}>
                    <Image
                        preload
                        fill
                        sizes="(min-width: 768px) 60vw, 100vw"
                        src={photos[0].MediaURL}
                        alt={alt(0)}
                        className="object-cover transition-[filter] group-hover:brightness-95"
                    />
                </button>

                {tiles.map((photo, i) => {
                    const at = i + 1;
                    return (
                        <button
                            key={`${photo.MediaURL}-${at}`}
                            type="button"
                            onClick={() => open(at)}
                            className={cn('group relative hidden overflow-hidden md:block', tiles.length === 1 && 'md:row-span-2')}>
                            <Image
                                fill
                                sizes="20vw"
                                src={photo.MediaURL}
                                alt={alt(at)}
                                className="object-cover transition-[filter] group-hover:brightness-95"
                            />
                        </button>
                    );
                })}

                <button
                    type="button"
                    onClick={() => open(0)}
                    className="text-meta text-ink absolute right-3 bottom-3 inline-flex items-center gap-2 rounded-[5px] bg-white/95 px-3 py-2 font-semibold shadow-[0_1px_2px_rgb(0_32_96/0.25)] hover:bg-white">
                    <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <rect x="3" y="3" width="7" height="7" />
                        <rect x="14" y="3" width="7" height="7" />
                        <rect x="3" y="14" width="7" height="7" />
                        <rect x="14" y="14" width="7" height="7" />
                    </svg>
                    {count === 1 ? 'View photo' : `View all ${count} photos`}
                </button>
            </div>

            <dialog
                ref={dialogRef}
                aria-label={`Photos of ${address}`}
                className="lightbox m-0 h-dvh max-h-none w-dvw max-w-none bg-transparent p-0 text-white"
                onKeyDown={(event) => {
                    if (event.key === 'ArrowRight') step(1);
                    if (event.key === 'ArrowLeft') step(-1);
                }}
                onClick={(event) => {
                    if (event.target === event.currentTarget) dialogRef.current?.close();
                }}
                onTouchStart={(event) => {
                    touchStartX.current = event.touches[0].clientX;
                }}
                onTouchEnd={(event) => {
                    if (touchStartX.current === null) return;
                    const delta = event.changedTouches[0].clientX - touchStartX.current;
                    if (Math.abs(delta) > 50) step(delta < 0 ? 1 : -1);
                    touchStartX.current = null;
                }}>
                <div className="flex h-full flex-col">
                    <div className="flex items-center justify-between px-4 py-3 sm:px-6">
                        <p className="text-meta font-medium tabular-nums" aria-live="polite">
                            {index + 1} of {count}
                        </p>
                        <button
                            type="button"
                            autoFocus
                            onClick={() => dialogRef.current?.close()}
                            className="text-meta inline-flex items-center gap-2 rounded-[5px] px-3 py-2 font-semibold hover:bg-white/10">
                            Close
                            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                <path d="M18 6 6 18M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    <div
                        className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 sm:px-20"
                        onClick={(event) => {
                            if (event.target === event.currentTarget) dialogRef.current?.close();
                        }}>
                        <Image
                            key={index}
                            src={photos[index].MediaURL}
                            alt={alt(index)}
                            width={1600}
                            height={1067}
                            className="lightbox-photo h-auto max-h-full w-auto max-w-full object-contain"
                        />

                        {count > 1 && (
                            <>
                                <LightboxArrow direction="previous" onClick={() => step(-1)} />
                                <LightboxArrow direction="next" onClick={() => step(1)} />
                            </>
                        )}
                    </div>

                    {count > 1 && (
                        <div className="flex justify-center gap-3 pb-6 sm:hidden">
                            <button type="button" onClick={() => step(-1)} className="text-meta rounded-[5px] bg-white/10 px-4 py-2.5 font-semibold">
                                Previous
                            </button>
                            <button type="button" onClick={() => step(1)} className="text-meta rounded-[5px] bg-white/10 px-4 py-2.5 font-semibold">
                                Next
                            </button>
                        </div>
                    )}
                </div>
            </dialog>
        </>
    );
}

function LightboxArrow({ direction, onClick }: { direction: 'previous' | 'next'; onClick: () => void }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={direction === 'next' ? 'Next photo' : 'Previous photo'}
            className={cn(
                'absolute top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 sm:inline-flex',
                direction === 'next' ? 'right-4' : 'left-4'
            )}>
            <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d={direction === 'next' ? 'm9 18 6-6-6-6' : 'm15 18-6-6 6-6'} />
            </svg>
        </button>
    );
}
