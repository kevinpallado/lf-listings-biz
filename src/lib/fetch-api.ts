export async function fetchAPI(path: string, options: RequestInit = {}) {
    const requestUrl = `${process.env.API_URL}/api/v1${path}`;

    try {
        const response = await fetch(requestUrl, {
            next: { revalidate: 60 },
            ...options,
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${process.env.API_TOKEN}`,
                ...options.headers
            }
        });

        if (response.status === 404) return null;
        return await response.json();
    } catch (error) {
        console.error(error);
        throw new Error('Please check if your server is running and you set all the required tokens.');
    }
}
