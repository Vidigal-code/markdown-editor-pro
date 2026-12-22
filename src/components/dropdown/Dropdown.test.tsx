import {cleanup, fireEvent, render, screen, within} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import {afterEach, beforeEach, describe, expect, it} from 'vitest';
import Render from '../../Render.tsx';
import {setCompactScreen} from '../../test/setup.ts';
import {GlobalUIProviderAdvancedOptions} from '../../type/context/GlobalUIAdvancedOptions.tsx';

const renderEditor = (): void => {
    render(
        <GlobalUIProviderAdvancedOptions>
            <MemoryRouter><Render/></MemoryRouter>
        </GlobalUIProviderAdvancedOptions>
    );
};

const open = (name: string) => {
    fireEvent.click(screen.getByRole('button', {name}));
};

describe('header menus', () => {
    beforeEach(() => localStorage.clear());
    afterEach(cleanup);

    it('opens a menu without a modal on large screens', () => {
        renderEditor();
        open('Aurora Dark');

        expect(screen.queryByRole('dialog')).toBeNull();
        expect(screen.getByRole('button', {name: 'Cherry Dark'})).toBeDefined();
    });

    describe('on small screens', () => {
        beforeEach(() => {
            setCompactScreen(true);
            renderEditor();
        });

        it('chooses the theme in a modal', () => {
            open('Aurora Dark');
            const dialog = within(screen.getByRole('dialog', {name: 'Theme'}));
            fireEvent.click(dialog.getByRole('button', {name: 'Cherry Dark'}));

            expect(screen.queryByRole('dialog')).toBeNull();
            expect(document.activeElement).toBe(screen.getByRole('button', {name: 'Cherry Dark'}));
        });

        it('chooses the language in a modal', () => {
            open('English');
            const dialog = within(screen.getByRole('dialog', {name: 'Language'}));
            fireEvent.click(dialog.getByRole('button', {name: 'Spanish'}));

            expect(screen.getByRole('button', {name: 'Español'})).toBeDefined();
        });

        it('shows the options in a modal that stays open while switching the mode', () => {
            open('Options');
            const dialog = within(screen.getByRole('dialog', {name: 'Options'}));
            fireEvent.click(dialog.getByRole('button', {name: 'Light mode'}));

            expect(dialog.getByRole('button', {name: 'Dark mode'})).toBeDefined();
        });

        it('closes with the button, with Escape and with a tap outside', () => {
            open('Options');
            fireEvent.click(screen.getByRole('heading', {name: 'Options'}));
            expect(screen.getByRole('dialog')).toBeDefined();
            open('Close');
            expect(screen.queryByRole('dialog')).toBeNull();

            open('Options');
            fireEvent.keyDown(screen.getByRole('dialog'), {key: 'Escape'});
            expect(screen.queryByRole('dialog')).toBeNull();

            open('Options');
            fireEvent.click(screen.getByRole('dialog'));
            expect(screen.queryByRole('dialog')).toBeNull();
        });
    });
});
