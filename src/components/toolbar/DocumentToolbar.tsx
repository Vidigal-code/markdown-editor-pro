import {type ChangeEvent, useRef} from 'react';
import translations from '../../assets/lang/index.ts';
import {
    HiddenFileInput,
    Input,
    InputGroup,
    PrimaryButton,
    SecondaryButton,
    Section,
    SectionTitle
} from '../../render.styles.ts';
import type {Language} from '../../type/Interface.ts';

interface DocumentToolbarProps {
    language: Language;
    fileName: string;
    githubUsername: string;
    canUndo: boolean;
    canRedo: boolean;
    canExport: boolean;
    onChangeFileName: (fileName: string) => void;
    onChangeGithubUsername: (username: string) => void;
    onDownload: () => void;
    onFetchReadme: () => void;
    onUndo: () => void;
    onRedo: () => void;
    onClean: () => void;
    onUpload: (file: File) => void;
    onViewPdf: () => void;
    onExportHtml: () => void;
}

export default function DocumentToolbar({
                                            language,
                                            fileName,
                                            githubUsername,
                                            canUndo,
                                            canRedo,
                                            canExport,
                                            onChangeFileName,
                                            onChangeGithubUsername,
                                            onDownload,
                                            onFetchReadme,
                                            onUndo,
                                            onRedo,
                                            onClean,
                                            onUpload,
                                            onViewPdf,
                                            onExportHtml
                                        }: Readonly<DocumentToolbarProps>) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const langData = translations[language];

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>): void => {
        const file = event.target.files?.[0];
        event.target.value = '';
        if (file) onUpload(file);
    };

    return (
        <>
            <Section>
                <SectionTitle>{langData.textFileManagement}</SectionTitle>
                <InputGroup>
                    <Input
                        placeholder={langData.textFilenamePlaceholder}
                        aria-label={langData.textFilenamePlaceholder}
                        value={fileName}
                        onChange={(event) => onChangeFileName(event.target.value)}
                    />
                    <PrimaryButton type="button" onClick={onDownload}>{langData.textDownload}</PrimaryButton>
                </InputGroup>
            </Section>
            <Section>
                <SectionTitle>{langData.textGitHubIntegration}</SectionTitle>
                <InputGroup>
                    <Input
                        placeholder={langData.textGitHubUsername}
                        aria-label={langData.textGitHubUsername}
                        value={githubUsername}
                        onChange={(event) => onChangeGithubUsername(event.target.value)}
                    />
                    <PrimaryButton type="button" onClick={onFetchReadme}>
                        {langData.textFetchREADME}
                    </PrimaryButton>
                </InputGroup>
            </Section>
            <Section>
                <SectionTitle>{langData.textEditorActions}</SectionTitle>
                <InputGroup>
                    <SecondaryButton type="button" onClick={onUndo} disabled={!canUndo}>
                        {langData.textUndo}
                    </SecondaryButton>
                    <SecondaryButton type="button" onClick={onRedo} disabled={!canRedo}>
                        {langData.textRedo}
                    </SecondaryButton>
                    <SecondaryButton type="button" onClick={onClean}>{langData.textClean}</SecondaryButton>
                    <SecondaryButton type="button" onClick={() => fileInputRef.current?.click()}>
                        {langData.textUpload}
                    </SecondaryButton>
                    <SecondaryButton type="button" onClick={onViewPdf} disabled={!canExport}>
                        {langData.textViewPDF}
                    </SecondaryButton>
                    <SecondaryButton type="button" onClick={onExportHtml} disabled={!canExport}>
                        {langData.textExportHTML}
                    </SecondaryButton>
                    <HiddenFileInput
                        type="file"
                        accept=".md,text/markdown,text/x-markdown"
                        aria-label={langData.textUpload}
                        ref={fileInputRef}
                        onChange={handleFileChange}
                    />
                </InputGroup>
            </Section>
        </>
    );
}
