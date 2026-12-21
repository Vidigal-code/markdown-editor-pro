import {describe, expect, it} from 'vitest';
import {getContrastRatio, getReadableTextColor} from './color.ts';

describe('color', () => {
    it('computes the WCAG contrast ratio', () => {
        expect(getContrastRatio('#000', '#ffffff')).toBeCloseTo(21);
        expect(getContrastRatio('#777777', '#ffffff')).toBeCloseTo(4.48, 2);
    });

    it('picks the text color that is readable over the background', () => {
        expect(getReadableTextColor('#84CC16')).toBe('#000000');
        expect(getReadableTextColor('#1D4ED8')).toBe('#ffffff');
    });

    it('rejects values that are not hex colors', () => {
        expect(() => getReadableTextColor('rgba(0, 0, 0, 1)')).toThrow('Invalid hex color');
    });
});
