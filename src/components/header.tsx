import Image from 'next/image';

import Logo from '@/public/londonfoster-logo-dark.png';

export default function Header() {
    return (
        <header className="border-rule border-b">
            <div className="shell flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
                <a href="https://londonfoster.com/" className="block w-32 sm:w-36" aria-label="London Foster Realty home">
                    <Image preload src={Logo} alt="London Foster Realty" className="h-auto w-full" />
                </a>
                <a
                    href="https://londonfoster.com/"
                    className="text-meta text-ink-soft hover:text-ink font-medium underline-offset-4 hover:underline">
                    londonfoster.com
                </a>
            </div>
        </header>
    );
}
