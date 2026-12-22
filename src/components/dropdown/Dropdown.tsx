import {type KeyboardEvent, type ReactNode, useEffect, useId, useRef, useState} from 'react';
import {COMPACT_SCREEN_QUERY} from '../../config/mediaQueries.ts';
import {useMediaQuery} from '../../hooks/useMediaQuery.ts';
import OptionsDialog from './OptionsDialog.tsx';
import {
    DropdownArrow,
    DropdownContainer,
    DropdownItem,
    DropdownList,
    DropdownToggle
} from './styleds/dropdown.styles.ts';
import {DialogList} from './styleds/optionsDialog.styles.ts';

export interface DropdownOption {
    id: string;
    label: ReactNode;
    ariaLabel?: string;
    keepOpen?: boolean;
    onSelect: () => void;
}

interface DropdownProps {
    title: string;
    closeLabel: string;
    label: string;
    options: DropdownOption[];
    selectedId?: string;
}

/** Drop-down menu that becomes a centered modal on small screens. */
export default function Dropdown({title, closeLabel, label, options, selectedId}: Readonly<DropdownProps>) {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const toggleRef = useRef<HTMLButtonElement>(null);
    const listId = useId();
    const isCompactScreen = useMediaQuery(COMPACT_SCREEN_QUERY);

    useEffect(() => {
        if (!isOpen) return;

        const closeWhenOutside = (event: Event): void => {
            if (!containerRef.current?.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', closeWhenOutside);
        document.addEventListener('focusin', closeWhenOutside);
        return () => {
            document.removeEventListener('mousedown', closeWhenOutside);
            document.removeEventListener('focusin', closeWhenOutside);
        };
    }, [isOpen]);

    const close = (): void => {
        setIsOpen(false);
        toggleRef.current?.focus();
    };

    const closeOnEscape = (event: KeyboardEvent): void => {
        if (event.key === 'Escape' && isOpen) {
            close();
        }
    };

    const selectOption = (option: DropdownOption): void => {
        option.onSelect();
        if (!option.keepOpen) close();
    };

    const items = options.map((option) => (
        <li key={option.id}>
            <DropdownItem
                type="button"
                aria-label={option.ariaLabel}
                aria-current={option.id === selectedId || undefined}
                onClick={() => selectOption(option)}
            >
                {option.label}
            </DropdownItem>
        </li>
    ));

    return (
        <DropdownContainer ref={containerRef} onKeyDown={closeOnEscape}>
            <DropdownToggle
                type="button"
                ref={toggleRef}
                aria-haspopup={isCompactScreen ? 'dialog' : undefined}
                aria-expanded={isOpen}
                aria-controls={isOpen ? listId : undefined}
                onClick={() => setIsOpen((previous) => !previous)}
            >
                {label}
                <DropdownArrow $isOpen={isOpen}/>
            </DropdownToggle>
            {isOpen && isCompactScreen && (
                <OptionsDialog title={title} closeLabel={closeLabel} onClose={close}>
                    <DialogList id={listId}>{items}</DialogList>
                </OptionsDialog>
            )}
            {isOpen && !isCompactScreen && <DropdownList id={listId}>{items}</DropdownList>}
        </DropdownContainer>
    );
}
