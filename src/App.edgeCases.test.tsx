import {cleanup, fireEvent, render, screen, waitFor} from '@testing-library/react';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import {App} from './App.tsx';

const click = (name: string): void => {
    fireEvent.click(screen.getByRole('button', {name}));
};

const openEditor = (): HTMLTextAreaElement => {
    render(<App/>);
    return screen.getByPlaceholderText<HTMLTextAreaElement>('Enter your markdown here...');
};

const saveRemoteExample = (): void => {
    localStorage.setItem('isGlobalUiAdvancedOptions', 'true');
    localStorage.setItem('customExamples', JSON.stringify([
        {id: 0, category: 'Empty', items: []},
        {id: 1, category: 'Remote', items: [{id: 0, title: 'Remote file', exampleText: '', exampleFile: '/remote.md'}]},
    ]));
};

describe('App edge cases', () => {
    beforeEach(() => {
        localStorage.clear();
        globalThis.location.hash = '#/render';
        vi.spyOn(console, 'error').mockImplementation(() => undefined);
        vi.spyOn(console, 'warn').mockImplementation(() => undefined);
        URL.createObjectURL = vi.fn(() => 'blob:document');
        URL.revokeObjectURL = vi.fn();
    });

    afterEach(() => {
        cleanup();
        vi.unstubAllGlobals();
        vi.restoreAllMocks();
    });

    it('loads an example stored in a remote file', async () => {
        saveRemoteExample();
        vi.stubGlobal('fetch', vi.fn(() => Promise.resolve(new Response('# Remote'))));
        const editor = openEditor();
        click('Remote file');

        await waitFor(() => expect(editor.value).toBe('# Remote'));
    });

    it('reports a remote example that cannot be loaded', async () => {
        saveRemoteExample();
        vi.stubGlobal('fetch', vi.fn(() => Promise.resolve(new Response('', {status: 500}))));
        openEditor();
        click('Remote file');

        expect((await screen.findByRole('alert')).textContent).toBe('Could not load the file.');
    });

    it('reports a draw from an empty category', () => {
        saveRemoteExample();
        openEditor();
        fireEvent.change(screen.getAllByPlaceholderText('Category Name')[0], {target: {value: 'empty'}});
        fireEvent.click(screen.getAllByRole('button', {name: 'Random'})[0]);

        expect(screen.getByRole('alert').textContent).toBe('No examples in category');
    });

    it('reports a file that cannot be read', async () => {
        const file = new File(['# Note'], 'note.md');
        vi.spyOn(file, 'text').mockRejectedValue(new Error('unreadable'));
        openEditor();
        fireEvent.change(screen.getByLabelText('Upload'), {target: {files: [file]}});

        expect((await screen.findByRole('alert')).textContent).toBe('Could not load the file.');
    });

    it('requires a GitHub username', () => {
        openEditor();
        click('Fetch README');

        expect(screen.getByRole('alert').textContent).toBe('GitHub username is required.');
    });

    it('starts with the defaults when the saved settings are invalid', () => {
        localStorage.setItem('isFocusMode', '"yes"');
        localStorage.setItem('language', 'xx');
        openEditor();

        expect(screen.getByRole('heading', {name: 'View Mode'})).toBeDefined();
        expect(console.warn).toHaveBeenCalledWith('Ignoring invalid value stored in "isFocusMode"');
    });

    it('starts in the saved language', () => {
        localStorage.setItem('language', 'es');
        render(<App/>);

        expect(screen.getByRole('button', {name: 'Español'})).toBeDefined();
    });

    it('closes the open menu when clicking outside', () => {
        openEditor();
        click('Options');
        fireEvent.mouseDown(screen.getByRole('button', {name: 'Back'}));
        expect(screen.getByRole('button', {name: 'Back'})).toBeDefined();
        fireEvent.mouseDown(document.body);

        expect(screen.queryByRole('button', {name: 'Back'})).toBeNull();
    });

    it('goes back to the landing page', () => {
        openEditor();
        click('Options');
        click('Back');

        expect(screen.getByRole('button', {name: 'Click here to get started'})).toBeDefined();
    });

    it('downloads the document with the chosen file name', () => {
        const downloads: string[] = [];
        vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (this: HTMLAnchorElement) {
            downloads.push(this.download);
        });
        openEditor();
        fireEvent.change(screen.getByPlaceholderText('Filename'), {target: {value: 'notes.md'}});
        click('Download');

        expect(downloads).toEqual(['notes.md']);
    });

    it('opens the print tab', () => {
        const open = vi.spyOn(globalThis, 'open').mockReturnValue(window);
        openEditor();
        click('View PDF');

        expect(open).toHaveBeenCalledWith('blob:document', '_blank');
        expect(screen.queryByRole('alert')).toBeNull();
    });
});
