/** Reads and validates a JSON value; missing, malformed or invalid data yields the fallback. */
export const readStoredJson = <T>(key: string, parse: (value: unknown) => T | null, fallback: T): T => {
    const storedValue = localStorage.getItem(key);
    if (storedValue === null) return fallback;

    try {
        const value = parse(JSON.parse(storedValue));
        if (value !== null) return value;
        console.warn(`Ignoring invalid value stored in "${key}"`);
        return fallback;
    } catch (error) {
        console.warn(`Ignoring malformed value stored in "${key}"`, error);
        return fallback;
    }
};

export const writeStoredJson = (key: string, value: unknown): void => {
    localStorage.setItem(key, JSON.stringify(value));
};

export const parseBoolean = (value: unknown): boolean | null => (typeof value === 'boolean' ? value : null);
