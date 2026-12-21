import {describe, expect, it} from 'vitest';
import {getContrastRatio} from '../../utils/color.ts';
import {
    getAllLayouts,
    getInitialLayoutId,
    getSelectableLayoutsByMode,
    getThemeByLayoutId,
    resolveLayoutIdForModeSwitch,
} from './index.ts';

// These predate the contrast rule and have known exceptions to it.
const LEGACY_FAMILIES = ['matrix', 'default', 'github', 'cyberpunk', 'aurora', 'nord', 'sunset', 'mono'];

const families = [...new Set(getAllLayouts().map(({id}) => id.replace(/-(dark|light)$/, '')))];
const contrastCheckedFamilies = families.filter((family) => !LEGACY_FAMILIES.includes(family));

describe('layouts', () => {
    it('has unique ids and a loadable template for every layout', () => {
        const ids = getAllLayouts().map(({id}) => id);

        expect(new Set(ids).size).toBe(ids.length);
        ids.forEach((id) => expect(() => getThemeByLayoutId(id)).not.toThrow());
    });

    it('registers every template file with matching metadata', () => {
        const templates = import.meta.glob<{ id: string; name: string; mode: string }>(
            './templates/*.json',
            {eager: true, import: 'default'}
        );
        const registered = getAllLayouts().map(({file, id, name, mode}) => [`./${file}`, {id, name, mode}]);

        expect(Object.keys(templates)).toHaveLength(registered.length);
        expect(templates).toMatchObject(Object.fromEntries(registered));
    });

    it.each(families.filter((family) => family !== 'default'))('switches %s between dark and light', (family) => {
        expect(resolveLayoutIdForModeSwitch(`${family}-dark`, 'light')).toBe(`${family}-light`);
        expect(resolveLayoutIdForModeSwitch(`${family}-light`, 'dark')).toBe(`${family}-dark`);
    });

    it.each(contrastCheckedFamilies.flatMap((family) => [`${family}-dark`, `${family}-light`]))(
        'keeps %s readable (WCAG AA)',
        (id) => {
            const theme = getThemeByLayoutId(id);

            expect(getContrastRatio(theme.text, theme.background)).toBeGreaterThanOrEqual(4.5);
            expect(getContrastRatio(theme.text, theme.secondary)).toBeGreaterThanOrEqual(4.5);
            expect(getContrastRatio(theme.codeText, theme.codeBackground)).toBeGreaterThanOrEqual(4.5);
            expect(getContrastRatio(theme.blockquote, theme.background)).toBeGreaterThanOrEqual(4.5);
            expect(getContrastRatio(theme.link, theme.background)).toBeGreaterThanOrEqual(4.5);
            expect(getContrastRatio(theme.onPrimary, theme.primary)).toBeGreaterThanOrEqual(4.5);
        }
    );

    it('lists each family once, in the requested mode', () => {
        const ids = getSelectableLayoutsByMode('dark').map(({id}) => id);

        expect(ids).toContain('dracula-dark');
        expect(ids).not.toContain('dracula-light');
    });

    it('switches a layout without a pair to the first one of the other mode', () => {
        expect(resolveLayoutIdForModeSwitch('default', 'dark')).toBe('matrix-dark');
    });

    it('falls back to the default layout when the saved one no longer exists', () => {
        expect(getInitialLayoutId('removed-theme')).toBe('aurora-dark');
        expect(getInitialLayoutId(null)).toBe('aurora-dark');
        expect(getInitialLayoutId('nord-light')).toBe('nord-light');
    });
});
