import type { Metadata } from 'next';
import { Schibsted_Grotesk } from 'next/font/google';

import './globals.css';

const schibsted = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-schibsted', display: 'swap' });

export const metadata: Metadata = {
    title: 'Listings | LondonFoster',
    description: 'Listings by LondonFoster Inc. Agents'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" className={schibsted.variable}>
            <body suppressHydrationWarning>{children}</body>
        </html>
    );
}
