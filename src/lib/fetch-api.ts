/** GET from the back-office API. Null means the API answered 404; every other failure throws, so an outage never looks like a missing page. */
export async function fetchAPI<T>(path: string): Promise<T | null> {
    const response = await fetch(`${process.env.API_URL}/api/v1${path}`, {
        // Matches the API's own cache and keeps us under its 60 requests a minute per IP.
        next: { revalidate: 300 },
        headers: {
            Accept: 'application/json',
            Authorization: `Bearer ${process.env.API_TOKEN}`
        }
    });

    if (response.status === 404) return null;
    if (!response.ok) throw new Error(`Back-office API answered ${response.status} for ${path}`);
    return await response.json();
}
