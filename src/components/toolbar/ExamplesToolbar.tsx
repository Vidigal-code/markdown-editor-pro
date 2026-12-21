import translations from '../../assets/lang/index.ts';
import {Section, SectionTitle} from '../../render.styles.ts';
import type {Example, Language} from '../../type/Interface.ts';
import ExampleList from '../example/ExampleList.tsx';
import ExampleListCustom from '../example/ExampleListCustom.tsx';
import RandomExampleSelector from '../example/RandomExampleSelector.tsx';

interface ExamplesToolbarProps {
    language: Language;
    markdown: string;
    onSelect: (example: Example) => void;
}

export default function ExamplesToolbar({language, markdown, onSelect}: Readonly<ExamplesToolbarProps>) {
    const {examples, textMessageCustomExampleList, textMessageExampleList} = translations[language];

    return (
        <>
            <Section>
                <SectionTitle>{textMessageCustomExampleList}</SectionTitle>
                <ExampleListCustom
                    markdown={markdown}
                    examples={examples}
                    onSelect={onSelect}
                    language={language}
                />
            </Section>
            <Section>
                <SectionTitle>{textMessageExampleList}</SectionTitle>
                <ExampleList language={language} examples={examples} onSelect={onSelect}/>
                <RandomExampleSelector examples={examples} onSelect={onSelect} language={language}/>
            </Section>
        </>
    );
}
