const RAW_CONTENT_URL = 'https://raw.githubusercontent.com';
const PROFILE_README_PATH = 'master/README.md';
const REQUEST_TIMEOUT_MS = 10_000;

/** Fetches the README of the profile repository (`<username>/<username>`). */
export const fetchProfileReadme = async (username: string): Promise<string> => {
    const owner = encodeURIComponent(username);
    const response = await fetch(`${RAW_CONTENT_URL}/${owner}/${owner}/${PROFILE_README_PATH}`, {
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch the README of "${username}" (HTTP ${response.status})`);
    }

    return response.text();
};
