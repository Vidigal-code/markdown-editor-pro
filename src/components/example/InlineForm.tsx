import {useState} from 'react';
import {Button, ButtonContainer, FormContainer, FormTitle, InputField} from './styleds/exampleListCustom.styles.ts';

interface InlineFormProps {
    title: string;
    placeholder: string;
    submitLabel: string;
    cancelLabel: string;
    onSubmit: (value: string) => void;
    onCancel: () => void;
}

export default function InlineForm({
                                       title,
                                       placeholder,
                                       submitLabel,
                                       cancelLabel,
                                       onSubmit,
                                       onCancel
                                   }: Readonly<InlineFormProps>) {
    const [value, setValue] = useState('');

    const handleSubmit = (): void => {
        const trimmedValue = value.trim();
        if (trimmedValue) onSubmit(trimmedValue);
    };

    return (
        <FormContainer>
            <FormTitle>{title}</FormTitle>
            <InputField
                type="text"
                placeholder={placeholder}
                aria-label={placeholder}
                value={value}
                onChange={(event) => setValue(event.target.value)}
            />
            <ButtonContainer>
                <Button type="button" onClick={handleSubmit}>{submitLabel}</Button>
                <Button type="button" onClick={onCancel}>{cancelLabel}</Button>
            </ButtonContainer>
        </FormContainer>
    );
}
