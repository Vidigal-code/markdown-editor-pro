const DARK_TEXT = '#000000';
const LIGHT_TEXT = '#ffffff';

const getRelativeLuminance = (hexColor: string): number => {
    const digits = hexColor.replace('#', '');
    const fullHex = digits.length === 3 ? digits.replace(/./g, '$&$&') : digits;

    if (!/^[\da-f]{6}$/i.test(fullHex)) {
        throw new Error(`Invalid hex color: ${hexColor}`);
    }

    const [red, green, blue] = [0, 2, 4].map((start) => {
        const channel = Number.parseInt(fullHex.slice(start, start + 2), 16) / 255;
        return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    });

    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

/** WCAG 2 contrast ratio between two hex colors, from 1 to 21. */
export const getContrastRatio = (firstColor: string, secondColor: string): number => {
    const first = getRelativeLuminance(firstColor);
    const second = getRelativeLuminance(secondColor);
    return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
};

export const getReadableTextColor = (backgroundColor: string): string =>
    getContrastRatio(backgroundColor, LIGHT_TEXT) >= getContrastRatio(backgroundColor, DARK_TEXT)
        ? LIGHT_TEXT
        : DARK_TEXT;
