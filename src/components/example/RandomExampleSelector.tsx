import {useState} from 'react';
import translations from '../../assets/lang/index.ts';
import type {ExampleListProps} from '../../type/Interface.ts';
import {pickRandom} from '../../utils/random.ts';
import {ActionButton, FormContainer, TextField} from './styleds/exampleList.styles.ts';
import {Message, SelectedExample, SelectorContainer, Title} from './styleds/randomExampleSelector.styles.ts';

interface SelectionResult {
    message: string;
    isError: boolean;
    selected?: { id: number; title: string; category: string };
}

export default function RandomExampleSelector({examples, onSelect, language}: Readonly<ExampleListProps>) {
    const [categoryInput, setCategoryInput] = useState('');
    const [result, setResult] = useState<SelectionResult | null>(null);
    const {textExamples} = translations[language];

    const handleRandomSelect = (): void => {
        const searchTerm = categoryInput.trim().toLowerCase();
        const category = pickRandom(examples.filter((entry) => entry.category.toLowerCase().includes(searchTerm)));

        if (!category) {
            setResult({message: `${textExamples.textCategoryNotFound}: ${searchTerm}`, isError: true});
            return;
        }

        const example = pickRandom(category.items);
        if (!example) {
            setResult({message: `${textExamples.textNoexamplesInCategory}: ${category.category}`, isError: true});
            return;
        }

        onSelect(example);
        setResult({
            message: `${textExamples.textRandomExampleSelectedFrom} ${category.category}`,
            isError: false,
            selected: {id: example.id, title: example.title, category: category.category}
        });
    };

    return (
        <SelectorContainer>
            <FormContainer>
                <TextField
                    type="text"
                    placeholder={textExamples.textCategoryName}
                    aria-label={textExamples.textCategoryName}
                    value={categoryInput}
                    onChange={(event) => setCategoryInput(event.target.value)}
                />
                <ActionButton type="button" onClick={handleRandomSelect} disabled={examples.length === 0}>
                    {textExamples.textRandom}
                </ActionButton>

                {result && <Message role="status" $isError={result.isError}>{result.message}</Message>}

                {result?.selected && (
                    <SelectedExample>
                        <Title>{textExamples.textSelected} : {result.selected.title}</Title>
                        <div>{textExamples.textCategory} : {result.selected.category}</div>
                        <div>ID: {result.selected.id}</div>
                    </SelectedExample>
                )}
            </FormContainer>
        </SelectorContainer>
    );
}
