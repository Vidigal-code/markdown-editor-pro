import {cleanup, fireEvent, render, screen, within} from '@testing-library/react';
import {afterEach, beforeEach, describe, expect, it} from 'vitest';
import {App} from './App.tsx';

const click = (name: string): void => {
    fireEvent.click(screen.getByRole('button', {name}));
};

const type = (field: HTMLElement, value: string): void => {
    fireEvent.change(field, {target: {value}});
};

const getEditor = () => screen.getByPlaceholderText<HTMLTextAreaElement>('Enter your markdown here...');

/** The custom list comes first; the read-only list and its random selector come second. */
const getSection = (title: string) => {
    const section = screen.getByRole('heading', {name: title}).parentElement;
    if (!section) throw new Error(`Section "${title}" not found`);
    return within(section);
};

describe('examples', () => {
    beforeEach(() => {
        localStorage.clear();
        localStorage.setItem('isGlobalUiAdvancedOptions', 'true');
        globalThis.location.hash = '#/render';
        render(<App/>);
    });

    afterEach(cleanup);

    it('saves the editor content as an example in a new category and loads it back', () => {
        const custom = getSection('Custom Examples List');
        fireEvent.click(custom.getByRole('button', {name: 'Clean'}));
        type(getEditor(), '# My note');
        click('Edit');
        click('Add Category');
        type(custom.getAllByPlaceholderText('Category Name')[0], '  Notes ');
        click('Save');
        click('Add Item');
        type(screen.getByPlaceholderText('Item Title'), 'First');
        click('Save Current Editor Content');
        click('Save Edit');
        type(getEditor(), '');
        click('First');

        expect(custom.getByRole('heading', {name: 'Notes'})).toBeDefined();
        expect(getEditor().value).toBe('# My note');
    });

    it('ignores a blank category name and deletes categories', () => {
        const custom = getSection('Custom Examples List');
        click('Edit');
        click('Add Category');
        click('Save');
        expect(screen.getByText('Add New Category')).toBeDefined();
        click('Cancel');
        click('Delete: Tables');

        expect(custom.queryByRole('heading', {name: 'Tables'})).toBeNull();
        click('Save Edit');
        click('All Examples');
        expect(custom.getByRole('heading', {name: 'Tables'})).toBeDefined();
    });

    it('draws a custom example by its exact category name', () => {
        const custom = getSection('Custom Examples List');
        const field = custom.getByPlaceholderText('Category Name');
        type(field, 'unknown');
        fireEvent.click(custom.getByRole('button', {name: 'Random'}));
        expect(custom.getByRole('alert').textContent).toBe('Category not found');

        type(field, 'quotes');
        fireEvent.click(custom.getByRole('button', {name: 'Random'}));
        expect(getEditor().value).toContain('This is a blockquote');
        expect(custom.queryByRole('alert')).toBeNull();
    });

    it('draws a random example and shows the category it came from', () => {
        const list = getSection('List of Examples');
        const field = list.getByPlaceholderText('Category Name');
        type(field, 'checklist');
        fireEvent.click(list.getByRole('button', {name: 'Random'}));

        expect(getEditor().value).toContain('- [x] Write Code');
        expect(list.getByText('Category : Checklists')).toBeDefined();

        type(field, 'unknown');
        fireEvent.click(list.getByRole('button', {name: 'Random'}));
        expect(list.getByRole('status').textContent).toBe('Category not found: unknown');
    });

    it('loads an example with its HTML source intact', () => {
        const list = getSection('List of Examples');
        fireEvent.click(list.getByRole('button', {name: 'HTML Example'}));

        expect(getEditor().value).toContain('<!DOCTYPE html>');
    });
});

describe('editing', () => {
    beforeEach(() => localStorage.clear());
    afterEach(cleanup);

    it('opens the editor from the landing page', () => {
        globalThis.location.hash = '#/';
        render(<App/>);
        click('Click here to get started');

        expect(getEditor()).toBeDefined();
    });

    it('cleans the document and undoes and redoes it', () => {
        globalThis.location.hash = '#/render';
        render(<App/>);
        const initialContent = getEditor().value;

        click('Clean');
        expect(getEditor().value).toBe('');
        click('Undo');
        expect(getEditor().value).toBe(initialContent);
        click('Redo');
        expect(getEditor().value).toBe('');
    });

    it('hides the tools in focus mode and remembers it', () => {
        globalThis.location.hash = '#/render';
        render(<App/>);
        click('Options');
        click('Focus mode');

        expect(screen.queryByRole('heading', {name: 'View Mode'})).toBeNull();
        expect(localStorage.getItem('isFocusMode')).toBe('true');
    });
});
