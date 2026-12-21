import translations from '../../assets/lang/index.ts';
import {ButtonRendererView, Section, SectionButtons, SectionTitle} from '../../render.styles.ts';
import {useGlobalAdvancedOptions} from '../../type/context/GlobalUIAdvancedOptions.tsx';
import type {Language, View} from '../../type/Interface.ts';

interface ViewModeToolbarProps {
    language: Language;
    selectedView: View;
    onSelectView: (view: View) => void;
}

export default function ViewModeToolbar({language, selectedView, onSelectView}: Readonly<ViewModeToolbarProps>) {
    const {isAdvancedOptions, toggleAdvancedOptions} = useGlobalAdvancedOptions();
    const langData = translations[language];

    const views: Array<{ view: View; label: string }> = [
        {view: 'both', label: langData.textBoth},
        {view: 'preview', label: langData.textPreview},
        {view: 'editor', label: langData.textEditor}
    ];

    return (
        <Section>
            <SectionTitle>{langData.textViewMode}</SectionTitle>
            <SectionButtons>
                {views.map(({view, label}) => (
                    <ButtonRendererView
                        key={view}
                        type="button"
                        aria-pressed={selectedView === view}
                        onClick={() => onSelectView(view)}
                    >
                        {label}
                    </ButtonRendererView>
                ))}
                <ButtonRendererView type="button" onClick={toggleAdvancedOptions}>
                    {isAdvancedOptions ? langData.textNormalOptions : langData.textAdvancedOptions}
                </ButtonRendererView>
            </SectionButtons>
        </Section>
    );
}
