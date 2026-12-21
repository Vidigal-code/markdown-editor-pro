import {act, renderHook} from '@testing-library/react';
import {beforeEach, describe, expect, it, vi} from 'vitest';
import {useCustomExamples} from './useCustomExamples.ts';

const initialExamples = [{
    id: 0,
    category: 'Basics',
    items: [{id: 0, title: 'Hello', exampleText: '# Hello', exampleFile: ''}],
}];

const renderExamples = () => renderHook(() => useCustomExamples(initialExamples)).result;

describe('useCustomExamples', () => {
    beforeEach(() => localStorage.clear());

    it('reads examples saved with the kebab-case keys of earlier versions', () => {
        localStorage.setItem('customExamples', JSON.stringify([
            {id: 3, category: 'Mine', items: [{id: 1, title: 'Old', 'example-text': '# Old', 'example-file': ''}]},
        ]));

        expect(renderExamples().current.categories).toEqual([
            {id: 3, category: 'Mine', items: [{id: 1, title: 'Old', exampleText: '# Old', exampleFile: ''}]},
        ]);
    });

    it('falls back to the initial examples when the saved data is malformed', () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
        localStorage.setItem('customExamples', '{broken');

        expect(renderExamples().current.categories).toEqual(initialExamples);
        expect(warn).toHaveBeenCalledOnce();
        warn.mockRestore();
    });

    it('keeps the valid entries and warns about the invalid ones', () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
        localStorage.setItem('customExamples', JSON.stringify([
            null,
            {id: 1, category: 'No items'},
            {id: 2, category: 'Valid', items: ['invalid', {id: 0, title: 'Untitled'}]},
        ]));

        expect(renderExamples().current.categories).toEqual([
            {id: 2, category: 'Valid', items: [{id: 0, title: 'Untitled', exampleText: '', exampleFile: ''}]},
        ]);
        expect(warn).toHaveBeenCalled();
        warn.mockRestore();
    });

    it('persists added and deleted entries across sessions', () => {
        const examples = renderExamples();
        act(() => examples.current.addCategory('Notes'));
        act(() => examples.current.addItem(1, 'Todo', '- [ ] task'));
        act(() => examples.current.deleteCategory(0));

        expect(renderExamples().current.categories).toEqual([
            {id: 1, category: 'Notes', items: [{id: 0, title: 'Todo', exampleText: '- [ ] task', exampleFile: ''}]},
        ]);
    });
});
