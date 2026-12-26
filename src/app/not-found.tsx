export default function NotFound() {
    return (
        <main className="flex min-h-dvh items-center justify-center px-5">
            <h1 className="text-lead text-ink-soft flex items-center gap-4 font-medium">
                <span className="text-ink font-semibold">404</span>
                <span aria-hidden="true" className="bg-rule h-6 w-px" />
                <span>Page not found</span>
            </h1>
        </main>
    );
}
