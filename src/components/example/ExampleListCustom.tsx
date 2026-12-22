import {useState} from 'react';
import translations from '../../assets/lang/index.ts';
import {useCustomExamples} from '../../hooks/useCustomExamples.ts';
import type {ExampleListCustomProps} from '../../type/Interface.ts';
import {pickRandom} from '../../utils/random.ts';
import InlineForm from './InlineForm.tsx';
import {
    ActionButton,
    ExampleButton,
    ExampleItem,
    ExampleListContainer,
    FormContainer,
    TextField
} from './styleds/exampleList.styles.ts';
import {
    ButtonContainer,
    CategoryActions,
    CategoryTitle,
    DeleteButton,
    ErrorMessage,
    List
} from './styleds/exampleListCustom.styles.ts';

type OpenForm = { type: 'category' } | { type: 'item'; categoryId: number };

export default function ExampleListCustom({
                                              examples,
                                              onSelect,
                                              markdown,
                                              language
                                          }: Readonly<ExampleListCustomProps>) {
    const {
        categories,
        restoreAll,
        clear,
        addCategory,
        deleteCategory,
        addItem,
        deleteItem
    } = useCustomExamples(examples);
    const [isEditing, setIsEditing] = useState(false);
    const [openForm, setOpenForm] = useState<OpenForm | null>(null);
    const [searchCategory, setSearchCategory] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const {textExamples} = translations[language];

    const closeForm = (): void => setOpenForm(null);

    const toggleEditing = (): void => {
        setIsEditing((previous) => !previous);
        closeForm();
    };

    const handleRandom = (): void => {
        const searchTerm = searchCategory.trim().toLowerCase();
        if (!searchTerm) return;

        const category = categories.find((entry) => entry.category.toLowerCase() === searchTerm);
        if (!category) {
            setErrorMessage(textExamples.textCategoryNotFound);
            return;
        }

        const example = pickRandom(category.items);
        if (!example) {
            setErrorMessage(textExamples.textNoexamplesInCategory);
            return;
        }

        onSelect(example);
        setErrorMessage('');
    };

    return (
        <ExampleListContainer>
            <ButtonContainer>
                <ActionButton type="button" onClick={toggleEditing}>
                    {isEditing ? textExamples.textSaveEdit : textExamples.textEdit}
                </ActionButton>
                {isEditing ? (
                    <ActionButton type="button" onClick={() => setOpenForm({type: 'category'})}>
                        {textExamples.textAddCategory}
                    </ActionButton>
                ) : (
                    <>
                        <ActionButton type="button" onClick={restoreAll}>{textExamples.textAllExamples}</ActionButton>
                        <ActionButton type="button" onClick={clear}>{textExamples.textClean}</ActionButton>
                    </>
                )}
            </ButtonContainer>

            {openForm?.type === 'category' && (
                <InlineForm
                    title={textExamples.textAddNewCategory}
                    placeholder={textExamples.textCategoryName}
                    submitLabel={textExamples.textSave}
                    cancelLabel={textExamples.textCancel}
                    onSubmit={(name) => {
                        addCategory(name);
                        closeForm();
                    }}
                    onCancel={closeForm}
                />
            )}

            {categories.map((category) => (
                <div key={category.id}>
                    <CategoryTitle>
                        {category.category}
                        {isEditing && (
                            <CategoryActions>
                                <ActionButton
                                    type="button"
                                    onClick={() => setOpenForm({type: 'item', categoryId: category.id})}
                                >
                                    {textExamples.textAddItem}
                                </ActionButton>
                                <DeleteButton
                                    type="button"
                                    aria-label={`${textExamples.textDelete}: ${category.category}`}
                                    onClick={() => deleteCategory(category.id)}
                                >
                                    ×
                                </DeleteButton>
                            </CategoryActions>
                        )}
                    </CategoryTitle>

                    {openForm?.type === 'item' && openForm.categoryId === category.id && (
                        <InlineForm
                            title={textExamples.textAddNewItem}
                            placeholder={textExamples.textItemTitle}
                            submitLabel={textExamples.textSaveCurrentEditorContent}
                            cancelLabel={textExamples.textCancel}
                            onSubmit={(title) => {
                                addItem(category.id, title, markdown);
                                closeForm();
                            }}
                            onCancel={closeForm}
                        />
                    )}

                    <List>
                        {category.items.map((item) => (
                            <ExampleItem key={item.id}>
                                <ExampleButton type="button" onClick={() => onSelect(item)}>
                                    {item.title}
                                </ExampleButton>
                                {isEditing && (
                                    <DeleteButton
                                        type="button"
                                        aria-label={`${textExamples.textDelete}: ${item.title}`}
                                        onClick={() => deleteItem(category.id, item.id)}
                                    >
                                        ×
                                    </DeleteButton>
                                )}
                            </ExampleItem>
                        ))}
                    </List>
                </div>
            ))}

            <FormContainer>
                <TextField
                    type="text"
                    placeholder={textExamples.textCategoryName}
                    aria-label={textExamples.textCategoryName}
                    value={searchCategory}
                    onChange={(event) => {
                        setSearchCategory(event.target.value);
                        setErrorMessage('');
                    }}
                />
                <ActionButton type="button" onClick={handleRandom}>{textExamples.textRandom}</ActionButton>
            </FormContainer>
            {errorMessage && <ErrorMessage role="alert">{errorMessage}</ErrorMessage>}
        </ExampleListContainer>
    );
}
