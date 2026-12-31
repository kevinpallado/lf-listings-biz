type Value = string | number | string[] | null | undefined;

/** True when a field has something worth showing. */
export function hasValue(value: Value): boolean {
    if (value === null || value === undefined) return false;
    if (Array.isArray(value)) return value.length > 0;
    return String(value).trim() !== '';
}

export function formatPrice(value: Value): string | null {
    if (!hasValue(value)) return null;
    const amount = Number(String(value).replace(/[^0-9.]/g, ''));
    if (!Number.isFinite(amount) || amount === 0) return String(value);
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);
}

export function formatNumber(value: Value): string | null {
    if (!hasValue(value)) return null;
    const amount = Number(value);
    return Number.isFinite(amount) ? new Intl.NumberFormat('en-US').format(amount) : String(value);
}

export function formatDate(value: Value): string | null {
    if (!hasValue(value)) return null;
    const raw = String(value);
    // Date-only strings are parsed as UTC; pin the zone so the day never shifts.
    const date = new Date(/^\d{4}-\d{2}-\d{2}$/.test(raw) ? `${raw}T00:00:00Z` : raw);
    if (Number.isNaN(date.getTime())) return raw;
    return new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' }).format(date);
}

/** MLS feature fields arrive as comma-separated strings or arrays; show them as a readable list. */
export function formatList(value: Value): string | null {
    if (!hasValue(value)) return null;
    const items = Array.isArray(value) ? value : String(value).split(',');
    return items
        .map((item) => item.trim())
        .filter(Boolean)
        .join(', ');
}

/** The address, or a stand-in when the listing has none. */
export function formatAddress(value: Value): string {
    return hasValue(value) ? String(value) : 'Address not available';
}
