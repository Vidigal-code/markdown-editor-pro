import {beforeEach} from 'vitest';

/** jsdom has neither media queries nor modal dialogs; the dialog stub only tracks the open state. */
export const setCompactScreen = (matches: boolean): void => {
    globalThis.matchMedia = (query) => Object.assign(new EventTarget(), {matches, media: query}) as MediaQueryList;
};

HTMLDialogElement.prototype.showModal = function (): void {
    this.open = true;
};
HTMLDialogElement.prototype.close = function (): void {
    this.open = false;
};

beforeEach(() => setCompactScreen(false));
