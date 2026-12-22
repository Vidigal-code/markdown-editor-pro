import {type MouseEvent, type ReactNode, useId, useLayoutEffect, useRef} from 'react';
import {DialogCloseButton, DialogContainer, DialogTitle} from './styleds/optionsDialog.styles.ts';

interface OptionsDialogProps {
    title: string;
    closeLabel: string;
    onClose: () => void;
    children: ReactNode;
}

/** Modal centered on the screen; closes with the button, Escape or a tap outside. */
export default function OptionsDialog({title, closeLabel, onClose, children}: Readonly<OptionsDialogProps>) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const titleId = useId();

    // The layout cleanup runs while the dialog is still in the DOM, so closing it gives the focus back.
    useLayoutEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        dialog.showModal();
        dialog.querySelector<HTMLElement>('[aria-current="true"]')?.focus();
        return () => dialog.close();
    }, []);

    const closeOnBackdrop = (event: MouseEvent): void => {
        if (event.target === dialogRef.current) onClose();
    };

    return (
        <DialogContainer ref={dialogRef} aria-labelledby={titleId} onCancel={onClose} onClick={closeOnBackdrop}>
            <DialogTitle id={titleId}>{title}</DialogTitle>
            {children}
            <DialogCloseButton type="button" onClick={onClose}>{closeLabel}</DialogCloseButton>
        </DialogContainer>
    );
}
