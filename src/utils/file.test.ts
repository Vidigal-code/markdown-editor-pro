import {describe, expect, it} from 'vitest';
import {isMarkdownFile, toSafeBaseName} from './file.ts';

describe('file', () => {
    it.each([
        ['README.md', 'README'],
        ['page.HTML', 'page'],
        ['a/b:c*?.md', 'abc'],
        ['.md', 'document'],
        ['', 'document'],
    ])('turns %j into the base name %j', (fileName, expected) => {
        expect(toSafeBaseName(fileName)).toBe(expected);
    });

    it('accepts only Markdown files', () => {
        expect(isMarkdownFile(new File([], 'NOTES.MD'))).toBe(true);
        expect(isMarkdownFile(new File([], 'notes.txt'))).toBe(false);
    });
});
