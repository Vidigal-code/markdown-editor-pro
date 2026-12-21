import {type KeyboardEvent, type ReactNode, useEffect, useId, useRef, useState} from 'react';
import {
    DropdownArrow,
    DropdownContainer,
    DropdownItem,
    DropdownList,
    DropdownToggle
} from './styleds/dropdown.styles.ts';

export interface DropdownOption {
    id: string;
    label: ReactNode;
    ariaLabel?: string;
    keepOpen?: boolean;
    onSelect: () => void;
}

interface DropdownProps {
    label: string;
    options: DropdownOption[];
    selectedId?: string;
}

export default function Dropdown({label, options, selectedId}: Readonly<DropdownProps>) {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const toggleRef = useRef<HTMLButtonElement>(null);
    const listId = useId();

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

    const closeOnEscape = (event: KeyboardEvent): void => {
        if (event.key === 'Escape' && isOpen) {
            setIsOpen(false);
            toggleRef.current?.focus();
        }
    };

    const selectOption = (option: DropdownOption): void => {
        option.onSelect();
        if (!option.keepOpen) setIsOpen(false);
    };

    return (
        <DropdownContainer ref={containerRef} onKeyDown={closeOnEscape}>
            <DropdownToggle
                type="button"
                ref={toggleRef}
                aria-expanded={isOpen}
                aria-controls={isOpen ? listId : undefined}
                onClick={() => setIsOpen((previous) => !previous)}
            >
                {label}
                <DropdownArrow $isOpen={isOpen}/>
            </DropdownToggle>
            {isOpen && (
                <DropdownList id={listId}>
                    {options.map((option) => (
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
                    ))}
                </DropdownList>
            )}
        </DropdownContainer>
    );
}
