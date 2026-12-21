import {useReducer} from 'react';

const MAX_HISTORY_ITEMS = 250;

interface HistoryState {
    entries: string[];
    index: number;
}

type HistoryAction =
    | { type: 'push'; content: string }
    | { type: 'undo' }
    | { type: 'redo' };

const historyReducer = (state: HistoryState, action: HistoryAction): HistoryState => {
    switch (action.type) {
        case 'push': {
            if (action.content === state.entries[state.index]) return state;
            const entries = [...state.entries.slice(0, state.index + 1), action.content].slice(-MAX_HISTORY_ITEMS);
            return {entries, index: entries.length - 1};
        }
        case 'undo':
            return state.index > 0 ? {...state, index: state.index - 1} : state;
        case 'redo':
            return state.index < state.entries.length - 1 ? {...state, index: state.index + 1} : state;
    }
};

/** Markdown content with a bounded undo/redo history. */
export const useMarkdownHistory = (getInitialMarkdown: () => string) => {
    const [{entries, index}, dispatch] = useReducer(
        historyReducer,
        null,
        (): HistoryState => ({entries: [getInitialMarkdown()], index: 0})
    );

    return {
        markdown: entries[index],
        canUndo: index > 0,
        canRedo: index < entries.length - 1,
        setMarkdown: (content: string): void => dispatch({type: 'push', content}),
        undo: (): void => dispatch({type: 'undo'}),
        redo: (): void => dispatch({type: 'redo'}),
    };
};
