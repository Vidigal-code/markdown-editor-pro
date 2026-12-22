
export type View = 'editor' | 'preview' | 'both';

export type Language = 'en' | 'pt' | 'es';

export interface TranslationData {
    menu: Record<Language, string>;
    textMessageExampleList: string;
    textMessageCustomExampleList: string;
    textErrorGitHubUserRequired: string;
    textErrorReadmeNotFound: string;
    textErrorExport: string;
    textErrorLoadFile: string;
    textSelectMarkdownFile: string;
    textAdvancedOptions: string;
    textNormalOptions: string;
    textOptions: string;
    textLanguage: string;
    textTheme: string;
    textClose: string;
    textFocusMode: string;
    textLightMode: string;
    textDarkMode: string;
    textShowTools: string;
    textAreaPlaceholderEditor: string;
    textBack: string;
    textGitHubUsername: string;
    textFilenamePlaceholder: string;
    textFileManagement: string;
    textDownload: string;
    textGitHubIntegration: string;
    textFetchREADME: string;
    textEditorActions: string;
    textUndo: string;
    textRedo: string;
    textClean: string;
    textUpload: string;
    textExportPDF: string;
    textViewPDF: string;
    textExportHTML: string;
    textViewMode: string;
    textPreview: string;
    textBoth: string;
    textEditor: string;
    textExamples: TextExamples;
    examples: ExampleCategory[];
}

export interface TextExamples {
    textEdit: string;
    textDelete: string;
    textSaveEdit: string;
    textSelected: string;
    textCategory: string;
    textSave: string;
    textCancel: string;
    textRandom: string;
    textCategoryName: string;
    textRandomExampleSelectedFrom: string;
    textNoexamplesInCategory: string;
    textNoexamplesAvailable: string;
    textCategoryNotFound: string;
    textAddNewCategory: string;
    textAddCategory: string;
    textAllExamples: string;
    textAddItem: string;
    textItemTitle: string;
    textAddNewItem: string;
    textSaveCurrentEditorContent: string;
    textClean: string;
}

export interface Example {
    id: number;
    title: string;
    exampleText: string;
    exampleFile: string;
}

export interface ExampleCategory {
    id: number;
    category: string;
    items: Example[];
}

export interface ExampleListProps {
    language: Language;
    examples: ExampleCategory[];
    onSelect: (example: Example) => void;
}

export interface ExampleListCustomProps extends ExampleListProps {
    markdown: string;
}

export interface EditorProps {
    language: Language;
    markdown: string;
    onChange: (value: string) => void;
}
