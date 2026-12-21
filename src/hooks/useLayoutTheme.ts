import {useMemo, useState} from 'react';
import {
    getInitialLayoutId,
    getLayoutById,
    getSelectableLayoutsByMode,
    getThemeByLayoutId,
    resolveLayoutIdForModeSwitch,
} from '../assets/layouts/index.ts';
import {storageKeys} from '../config/storageKeys.ts';

export const useLayoutTheme = () => {
    const [selectedLayoutId, setSelectedLayoutId] = useState<string>(() =>
        getInitialLayoutId(localStorage.getItem(storageKeys.selectedLayoutId))
    );

    const mode = getLayoutById(selectedLayoutId)?.mode ?? 'light';
    const theme = useMemo(() => getThemeByLayoutId(selectedLayoutId), [selectedLayoutId]);
    const layoutOptions = useMemo(() => getSelectableLayoutsByMode(mode), [mode]);

    const selectLayout = (layoutId: string): void => {
        setSelectedLayoutId(layoutId);
        localStorage.setItem(storageKeys.selectedLayoutId, layoutId);
    };

    const toggleMode = (): void => {
        selectLayout(resolveLayoutIdForModeSwitch(selectedLayoutId, mode === 'dark' ? 'light' : 'dark'));
    };

    return {selectedLayoutId, isDarkMode: mode === 'dark', theme, layoutOptions, selectLayout, toggleMode};
};
