/* eslint-disable react-refresh/only-export-components */
import React, {createContext, useContext, useEffect, useMemo, useState} from 'react';
import {storageKeys} from '../../config/storageKeys.ts';
import {parseBoolean, readStoredJson, writeStoredJson} from '../../utils/storage.ts';

interface AdvancedOptionsContextType {
    isAdvancedOptions: boolean;
    toggleAdvancedOptions: () => void;
}

const AdvancedOptionsContext = createContext<AdvancedOptionsContextType | undefined>(undefined);

export const GlobalUIProviderAdvancedOptions: React.FC<{ children: React.ReactNode }> = ({children}) => {
    const [isAdvancedOptions, setIsAdvancedOptions] = useState<boolean>(() =>
        readStoredJson(storageKeys.isAdvancedOptions, parseBoolean, false)
    );

    useEffect(() => {
        writeStoredJson(storageKeys.isAdvancedOptions, isAdvancedOptions);
    }, [isAdvancedOptions]);

    const contextValue = useMemo(() => ({
        isAdvancedOptions,
        toggleAdvancedOptions: () => setIsAdvancedOptions((previous) => !previous),
    }), [isAdvancedOptions]);

    return (
        <AdvancedOptionsContext.Provider value={contextValue}>
            {children}
        </AdvancedOptionsContext.Provider>
    );
};

export const useGlobalAdvancedOptions = (): AdvancedOptionsContextType => {
    const context = useContext(AdvancedOptionsContext);
    if (!context) {
        throw new Error('useGlobalAdvancedOptions must be used within a GlobalUIProviderAdvancedOptions');
    }
    return context;
};
