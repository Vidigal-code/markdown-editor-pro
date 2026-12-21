import {defaultSchema, type Options} from 'rehype-sanitize';

/** GitHub's allowlist plus the presentational HTML that is common in README files. */
export const markdownSanitizeSchema: Options = {
    ...defaultSchema,
    // Ids stay untouched so that footnotes and in-page links keep working.
    clobber: ['name'],
    strip: ['script', 'style'],
    tagNames: [
        ...(defaultSchema.tagNames ?? []),
        'abbr', 'center', 'figcaption', 'figure', 'font', 'mark', 'small', 'u',
    ],
    attributes: {
        ...defaultSchema.attributes,
        '*': [...(defaultSchema.attributes?.['*'] ?? []), 'className', 'style'],
    },
};
