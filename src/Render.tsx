import {useRef, useState} from 'react';
import {flushSync} from 'react-dom';
import {ThemeProvider} from 'styled-components';
import {fetchProfileReadme} from './api/githubApi.ts';
import translations from './assets/lang/index.ts';
import Editor from './components/editor/Editor.tsx';
import Footer from './components/footer/Footer.tsx';
import Header from './components/header/Header.tsx';
import Preview from './components/preview/Preview.tsx';
import DocumentToolbar from './components/toolbar/DocumentToolbar.tsx';
import ExamplesToolbar from './components/toolbar/ExamplesToolbar.tsx';
import ViewModeToolbar from './components/toolbar/ViewModeToolbar.tsx';
import {storageKeys} from './config/storageKeys.ts';
import {useLanguage} from './hooks/useLanguage.ts';
import {useLayoutTheme} from './hooks/useLayoutTheme.ts';
import {useMarkdownHistory} from './hooks/useMarkdownHistory.ts';
import {useTransientMessage} from './hooks/useTransientMessage.ts';
import {
    Container,
    Content,
    EditorPreviewContainer,
    ErrorBanner,
    SeparatorFooter,
    ToolbarContainer
} from './render.styles.ts';
import {downloadPreviewHtml, openPrintablePreview} from './services/documentExport.ts';
import {useGlobalAdvancedOptions} from './type/context/GlobalUIAdvancedOptions.tsx';
import type {Example, View} from './type/Interface.ts';
import {GlobalStyles} from './type/themes.ts';
import {downloadTextFile, isMarkdownFile} from './utils/file.ts';
import {parseBoolean, readStoredJson, writeStoredJson} from './utils/storage.ts';

const DEFAULT_FILE_NAME = 'README.md';

export default function Render() {
    const {language, selectLanguage} = useLanguage();
    const {selectedLayoutId, isDarkMode, theme, layoutOptions, selectLayout, toggleMode} = useLayoutTheme();
    const {isAdvancedOptions} = useGlobalAdvancedOptions();
    const {message: errorMessage, showMessage: showError} = useTransientMessage();
    const langData = translations[language];
    const {markdown, canUndo, canRedo, setMarkdown, undo, redo} = useMarkdownHistory(
        () => langData.examples[0]?.items[0]?.exampleText ?? ''
    );

    const [fileName, setFileName] = useState(DEFAULT_FILE_NAME);
    const [githubUsername, setGithubUsername] = useState('');
    const [selectedView, setSelectedView] = useState<View>('both');
    const [isFocusMode, setIsFocusMode] = useState(() =>
        readStoredJson(storageKeys.isFocusMode, parseBoolean, false)
    );
    const previewRef = useRef<HTMLDivElement>(null);

    const isEditorVisible = isFocusMode || selectedView !== 'preview';
    const isPreviewVisible = isFocusMode || selectedView !== 'editor';

    const toggleFocusMode = (): void => {
        const nextIsFocusMode = !isFocusMode;
        setIsFocusMode(nextIsFocusMode);
        writeStoredJson(storageKeys.isFocusMode, nextIsFocusMode);
        if (nextIsFocusMode) setSelectedView('both');
    };

    const fetchReadme = async (): Promise<void> => {
        const username = githubUsername.trim();
        if (!username) {
            showError(langData.textErrorGitHubUserRequired);
            return;
        }

        try {
            setMarkdown(await fetchProfileReadme(username));
        } catch (error) {
            console.error(error);
            showError(langData.textErrorReadmeNotFound);
        }
    };

    const uploadFile = async (file: File): Promise<void> => {
        if (!isMarkdownFile(file)) {
            showError(langData.textSelectMarkdownFile);
            return;
        }

        try {
            setMarkdown(await file.text());
        } catch (error) {
            console.error('Failed to read the selected file', error);
            showError(langData.textErrorLoadFile);
        }
    };

    const selectExample = async ({exampleText, exampleFile}: Example): Promise<void> => {
        if (exampleText) {
            setMarkdown(exampleText);
            return;
        }
        if (!exampleFile) return;

        try {
            const response = await fetch(exampleFile);
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            setMarkdown(await response.text());
        } catch (error) {
            console.error('Failed to load the example file', error);
            showError(langData.textErrorLoadFile);
        }
    };

    const exportPreview = (exportDocument: typeof downloadPreviewHtml): void => {
        if (!isPreviewVisible) {
            // The export copies the rendered preview, so it has to be in the DOM first.
            flushSync(() => setSelectedView('both'));
        }
        if (!previewRef.current) return;

        try {
            exportDocument({previewElement: previewRef.current, fileName, language});
        } catch (error) {
            console.error('Failed to export the document', error);
            showError(langData.textErrorExport);
        }
    };

    return (
        <ThemeProvider theme={theme}>
            <GlobalStyles/>
            <Container $isFocusMode={isFocusMode}>
                <Header
                    language={language}
                    onChangeLanguage={selectLanguage}
                    selectedLayoutId={selectedLayoutId}
                    onChangeLayout={selectLayout}
                    layoutOptions={layoutOptions}
                    isDarkMode={isDarkMode}
                    onToggleDarkMode={toggleMode}
                    isFocusMode={isFocusMode}
                    onToggleFocusMode={toggleFocusMode}
                />
                <Content $isFocusMode={isFocusMode}>
                    {!isFocusMode && (
                        <>
                            {errorMessage && (
                                <ToolbarContainer>
                                    <ErrorBanner role="alert">{errorMessage}</ErrorBanner>
                                </ToolbarContainer>
                            )}
                            <ToolbarContainer>
                                {isAdvancedOptions ? (
                                    <ExamplesToolbar
                                        language={language}
                                        markdown={markdown}
                                        onSelect={(example) => void selectExample(example)}
                                    />
                                ) : (
                                    <DocumentToolbar
                                        language={language}
                                        fileName={fileName}
                                        githubUsername={githubUsername}
                                        onChangeGithubUsername={setGithubUsername}
                                        canUndo={canUndo}
                                        canRedo={canRedo}
                                        canExport={markdown.trim().length > 0}
                                        onChangeFileName={setFileName}
                                        onDownload={() =>
                                            downloadTextFile(markdown, fileName || 'document.md', 'text/markdown')
                                        }
                                        onFetchReadme={() => void fetchReadme()}
                                        onUndo={undo}
                                        onRedo={redo}
                                        onClean={() => setMarkdown('')}
                                        onUpload={(file) => void uploadFile(file)}
                                        onViewPdf={() => exportPreview(openPrintablePreview)}
                                        onExportHtml={() => exportPreview(downloadPreviewHtml)}
                                    />
                                )}
                            </ToolbarContainer>
                            <ToolbarContainer>
                                <ViewModeToolbar
                                    language={language}
                                    selectedView={selectedView}
                                    onSelectView={setSelectedView}
                                />
                            </ToolbarContainer>
                        </>
                    )}
                    <EditorPreviewContainer $isFocusMode={isFocusMode}>
                        {isEditorVisible && (
                            <Editor markdown={markdown} onChange={setMarkdown} language={language}/>
                        )}
                        {isPreviewVisible && <Preview markdown={markdown} ref={previewRef}/>}
                    </EditorPreviewContainer>
                </Content>
            </Container>
            <SeparatorFooter>
                <Footer/>
            </SeparatorFooter>
        </ThemeProvider>
    );
}
