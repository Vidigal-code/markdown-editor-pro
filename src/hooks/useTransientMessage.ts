import {useCallback, useEffect, useState} from 'react';

const MESSAGE_DURATION_MS = 2_000;

export const useTransientMessage = () => {
    const [message, setMessage] = useState<{ text: string } | null>(null);

    useEffect(() => {
        if (!message) return;
        const timeoutId = setTimeout(() => setMessage(null), MESSAGE_DURATION_MS);
        return () => clearTimeout(timeoutId);
    }, [message]);

    const showMessage = useCallback((text: string): void => setMessage({text}), []);

    return {message: message?.text ?? null, showMessage};
};
