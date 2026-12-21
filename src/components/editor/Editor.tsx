import translations from '../../assets/lang/index.ts';
import type {EditorProps} from '../../type/Interface.ts';
import {EditorContainer} from './styleds/editor.styles.ts';

export default function Editor({markdown, onChange, language}: Readonly<EditorProps>) {
    const placeholder = translations[language].textAreaPlaceholderEditor;

    return (
        <EditorContainer
            value={markdown}
            onChange={(event) => onChange(event.target.value)}
            placeholder={placeholder}
            aria-label={placeholder}
        />
    );
}
