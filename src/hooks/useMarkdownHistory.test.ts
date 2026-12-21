import {act, renderHook} from '@testing-library/react';
import {describe, expect, it} from 'vitest';
import {useMarkdownHistory} from './useMarkdownHistory.ts';

const renderHistory = () => renderHook(() => useMarkdownHistory(() => 'initial')).result;

describe('useMarkdownHistory', () => {
    it('undoes and redoes changes', () => {
        const history = renderHistory();
        act(() => history.current.setMarkdown('changed'));

        act(() => history.current.undo());
        expect(history.current).toMatchObject({markdown: 'initial', canUndo: false, canRedo: true});

        act(() => history.current.redo());
        expect(history.current).toMatchObject({markdown: 'changed', canUndo: true, canRedo: false});
    });

    it('discards the redo entries after a new change', () => {
        const history = renderHistory();
        act(() => history.current.setMarkdown('first'));
        act(() => history.current.undo());
        act(() => history.current.setMarkdown('second'));

        expect(history.current).toMatchObject({markdown: 'second', canRedo: false});
    });

    it('keeps at most 250 entries', () => {
        const history = renderHistory();
        act(() => {
            for (let edit = 1; edit <= 300; edit++) history.current.setMarkdown(`edit ${edit}`);
        });
        act(() => {
            for (let step = 0; step < 300; step++) history.current.undo();
        });

        expect(history.current).toMatchObject({markdown: 'edit 51', canUndo: false});
    });
});
