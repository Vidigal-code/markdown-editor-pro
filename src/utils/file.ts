const DEFAULT_FILE_NAME = 'document';
const OBJECT_URL_LIFETIME_MS = 1_000;

export const isMarkdownFile = (file: File): boolean => file.name.toLowerCase().endsWith('.md');

/** Removes the .md/.html extension and the characters that file systems reject. */
export const toSafeBaseName = (fileName: string): string =>
    fileName
        .replace(/\.(md|html)$/i, '')
        .replace(/[\\/:*?"<>|]+/g, '')
        .trim() || DEFAULT_FILE_NAME;

export const downloadTextFile = (content: string, fileName: string, mimeType: string): void => {
    const url = URL.createObjectURL(new Blob([content], {type: `${mimeType};charset=utf-8`}));
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    globalThis.setTimeout(() => URL.revokeObjectURL(url), OBJECT_URL_LIFETIME_MS);
};
