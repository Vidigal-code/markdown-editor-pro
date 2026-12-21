import {cleanup, fireEvent, render, screen, waitFor} from '@testing-library/react';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import {App} from './App.tsx';

const openEditor = async (): Promise<HTMLTextAreaElement> => {
    render(<App/>);
    return screen.findByPlaceholderText<HTMLTextAreaElement>('Enter your markdown here...', {}, {timeout: 10_000});
};

const click = (name: string): void => {
    fireEvent.click(screen.getByRole('button', {name}));
};

describe('App', () => {
    beforeEach(() => {
        localStorage.clear();
        globalThis.location.hash = '#/render';
    });

    afterEach(() => {
        cleanup();
        vi.unstubAllGlobals();
        vi.restoreAllMocks();
    });

    it('renders the typed Markdown, including GitHub tables, without unsafe HTML', async () => {
        const editor = await openEditor();
        fireEvent.change(editor, {
            target: {value: '# Title\n\n| A |\n|---|\n| cell |\n\n<img src="x" alt="pic" onerror="alert(1)">'},
        });

        expect(screen.getByRole('heading', {name: 'Title'})).toBeDefined();
        expect(screen.getByRole('cell', {name: 'cell'})).toBeDefined();
        expect(screen.getByAltText('pic').getAttribute('onerror')).toBeNull();
    });

    it('keeps HTML inside code blocks and block quotes next to HTML', async () => {
        const editor = await openEditor();
        fireEvent.change(editor, {
            target: {value: '> quote\n\n<b>bold</b>\n\n```html\n<!DOCTYPE html>\n<script>run()</script>\n```'},
        });

        expect(document.querySelector('blockquote')?.textContent).toContain('quote');
        expect(document.querySelector('pre')?.textContent).toBe('<!DOCTYPE html>\n<script>run()</script>\n');
    });

    it('removes scripts, styles, frames and unsafe links', async () => {
        const editor = await openEditor();
        fireEvent.change(editor, {
            target: {
                value: 'safe\n\n<script>run()</script><style>body{display:none}</style><iframe src="https://x.com"></iframe>'
                    + '\n\n<a href="javascript:run()">unsafe link</a>',
            },
        });

        const preview = document.querySelector('.markdown-preview-content');
        expect(preview?.querySelector('script, style, iframe')).toBeNull();
        expect(preview?.textContent).not.toContain('run()');
        expect(preview?.textContent).not.toContain('display:none');
        expect(screen.getByText('unsafe link').getAttribute('href') ?? '').not.toContain('javascript');
    });

    it('links footnotes to their definitions', async () => {
        const editor = await openEditor();
        fireEvent.change(editor, {target: {value: 'Text[^1]\n\n[^1]: The note'}});

        const href = document.querySelector('sup a')?.getAttribute('href') ?? '';
        expect(document.getElementById(href.slice(1))?.textContent).toContain('The note');
    });

    it('selects a theme, switches its mode and remembers it', async () => {
        await openEditor();
        click('Aurora Dark');
        click('Dracula Dark');
        click('Options');
        click('Light mode');

        expect(screen.getByRole('button', {name: 'Dracula Light'})).toBeDefined();
        expect(localStorage.getItem('selectedLayoutId')).toBe('dracula-light');
    });

    it('closes the open menu with Escape', async () => {
        await openEditor();
        click('Aurora Dark');
        fireEvent.keyDown(screen.getByRole('button', {name: 'Dracula Dark'}), {key: 'Escape'});

        expect(screen.queryByRole('button', {name: 'Dracula Dark'})).toBeNull();
    });

    it('changes the interface language', async () => {
        await openEditor();
        click('English');
        click('Portuguese');

        expect(screen.getByRole('button', {name: 'Português'})).toBeDefined();
        expect(localStorage.getItem('language')).toBe('pt');
    });

    it('loads the README of a GitHub profile', async () => {
        const fetchMock = vi.fn(() => Promise.resolve(new Response('# From GitHub')));
        vi.stubGlobal('fetch', fetchMock);
        const editor = await openEditor();
        fireEvent.change(screen.getByPlaceholderText('GitHub Username'), {target: {value: 'octocat'}});
        click('Fetch README');

        await waitFor(() => expect(editor.value).toBe('# From GitHub'));
        expect(fetchMock).toHaveBeenCalledWith(
            'https://raw.githubusercontent.com/octocat/octocat/master/README.md',
            expect.anything()
        );
    });

    it('reports a missing README and keeps the current content', async () => {
        vi.spyOn(console, 'error').mockImplementation(() => undefined);
        vi.stubGlobal('fetch', vi.fn(() => Promise.resolve(new Response('', {status: 404}))));
        const editor = await openEditor();
        const previousContent = editor.value;
        fireEvent.change(screen.getByPlaceholderText('GitHub Username'), {target: {value: 'nobody'}});
        click('Fetch README');

        expect((await screen.findByRole('alert')).textContent).toContain('README not found');
        expect(editor.value).toBe(previousContent);
    });

    it('exports the rendered HTML even when only the editor is visible', async () => {
        const createObjectURL = vi.fn((blob: Blob) => `blob:${blob.size}`);
        vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined);
        URL.createObjectURL = createObjectURL;
        URL.revokeObjectURL = vi.fn();
        const editor = await openEditor();
        fireEvent.change(editor, {target: {value: '# Exported'}});
        click('Editor');
        click('Export HTML');

        const html = await createObjectURL.mock.calls[0][0].text();
        expect(html).toContain('<title>README</title>');
        expect(html).toContain('<h1>Exported</h1>');
    });

    it('keeps the GitHub username while the toolbar is hidden', async () => {
        await openEditor();
        fireEvent.change(screen.getByPlaceholderText('GitHub Username'), {target: {value: 'octocat'}});
        click('Advanced Options');
        click('Normal Options');

        expect(screen.getByPlaceholderText<HTMLInputElement>('GitHub Username').value).toBe('octocat');
    });

    it('reports when the browser blocks the print tab', async () => {
        vi.spyOn(console, 'error').mockImplementation(() => undefined);
        vi.spyOn(globalThis, 'open').mockReturnValue(null);
        URL.createObjectURL = vi.fn(() => 'blob:print');
        URL.revokeObjectURL = vi.fn();
        await openEditor();
        click('View PDF');

        expect((await screen.findByRole('alert')).textContent).toContain('pop-ups');
    });

    it('uploads Markdown files and rejects other types', async () => {
        const editor = await openEditor();
        const fileInput = screen.getByLabelText('Upload');
        fireEvent.change(fileInput, {target: {files: [new File(['# Uploaded'], 'notes.md')]}});
        await waitFor(() => expect(editor.value).toBe('# Uploaded'));

        fireEvent.change(fileInput, {target: {files: [new File(['text'], 'notes.txt')]}});
        expect((await screen.findByRole('alert')).textContent).toContain('Markdown');
        expect(editor.value).toBe('# Uploaded');
    });

    it('deletes a custom example without loading it', async () => {
        const editor = await openEditor();
        const previousContent = editor.value;
        click('Advanced Options');
        click('Edit');
        click('Delete: JavaScript Example');

        expect(screen.queryByRole('button', {name: 'Delete: JavaScript Example'})).toBeNull();
        expect(editor.value).toBe(previousContent);
    });
});
