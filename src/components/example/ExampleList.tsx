import translations from '../../assets/lang/index.ts';
import type {ExampleListProps} from '../../type/Interface.ts';
import {CategoryTitle, ExampleButton, ExampleItem, ExampleListContainer, List} from './styleds/exampleList.styles.ts';

export default function ExampleList({examples, onSelect, language}: Readonly<ExampleListProps>) {
    if (examples.length === 0) {
        return (
            <ExampleListContainer>
                {translations[language].textExamples.textNoexamplesAvailable}
            </ExampleListContainer>
        );
    }

    return (
        <ExampleListContainer>
            {examples.map((category) => (
                <div key={category.id}>
                    <CategoryTitle>{category.category}</CategoryTitle>
                    <List>
                        {category.items.map((item) => (
                            <ExampleItem key={item.id}>
                                <ExampleButton type="button" onClick={() => onSelect(item)}>
                                    {item.title}
                                </ExampleButton>
                            </ExampleItem>
                        ))}
                    </List>
                </div>
            ))}
        </ExampleListContainer>
    );
}
