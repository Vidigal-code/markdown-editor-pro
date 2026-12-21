import {useState} from 'react';
import {storageKeys} from '../config/storageKeys.ts';
import type {Example, ExampleCategory} from '../type/Interface.ts';
import {readStoredJson, writeStoredJson} from '../utils/storage.ts';

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null;

/** Also accepts the kebab-case keys written by earlier versions. */
const parseExample = (value: unknown): Example | null => {
    if (!isRecord(value) || typeof value.id !== 'number' || typeof value.title !== 'string') return null;

    const exampleText = value.exampleText ?? value['example-text'];
    const exampleFile = value.exampleFile ?? value['example-file'];

    return {
        id: value.id,
        title: value.title,
        exampleText: typeof exampleText === 'string' ? exampleText : '',
        exampleFile: typeof exampleFile === 'string' ? exampleFile : '',
    };
};

const parseValidEntries = <T>(values: unknown[], parse: (value: unknown) => T | null): T[] => {
    const entries = values.map(parse).filter((entry) => entry !== null);
    if (entries.length < values.length) {
        console.warn(`Ignored ${values.length - entries.length} invalid saved example entries`);
    }
    return entries;
};

const parseCategory = (value: unknown): ExampleCategory | null => {
    if (!isRecord(value) || typeof value.id !== 'number' || typeof value.category !== 'string') return null;
    if (!Array.isArray(value.items)) return null;

    return {
        id: value.id,
        category: value.category,
        items: parseValidEntries(value.items, parseExample),
    };
};

const parseCategories = (value: unknown): ExampleCategory[] | null =>
    Array.isArray(value) ? parseValidEntries(value, parseCategory) : null;

const getNextId = (entries: ReadonlyArray<{ id: number }>): number =>
    entries.reduce((highestId, {id}) => Math.max(highestId, id), -1) + 1;

export const useCustomExamples = (initialExamples: ExampleCategory[]) => {
    const [categories, setCategories] = useState<ExampleCategory[]>(() =>
        readStoredJson(storageKeys.customExamples, parseCategories, initialExamples)
    );

    const save = (nextCategories: ExampleCategory[]): void => {
        writeStoredJson(storageKeys.customExamples, nextCategories);
        setCategories(nextCategories);
    };

    const updateItems = (categoryId: number, update: (items: Example[]) => Example[]): void => {
        save(categories.map((category) => (
            category.id === categoryId ? {...category, items: update(category.items)} : category
        )));
    };

    const reset = (nextCategories: ExampleCategory[]): void => {
        localStorage.removeItem(storageKeys.customExamples);
        setCategories(nextCategories);
    };

    return {
        categories,
        restoreAll: (): void => reset(initialExamples),
        clear: (): void => reset([]),
        addCategory: (category: string): void =>
            save([...categories, {id: getNextId(categories), category, items: []}]),
        deleteCategory: (categoryId: number): void =>
            save(categories.filter((category) => category.id !== categoryId)),
        addItem: (categoryId: number, title: string, exampleText: string): void =>
            updateItems(categoryId, (items) => [
                ...items,
                {id: getNextId(items), title, exampleText, exampleFile: ''},
            ]),
        deleteItem: (categoryId: number, itemId: number): void =>
            updateItems(categoryId, (items) => items.filter((item) => item.id !== itemId)),
    };
};
