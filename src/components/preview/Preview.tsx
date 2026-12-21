import type {Ref} from 'react';
import ReactMarkdown, {type Options} from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize from 'rehype-sanitize';
import remarkGfm from 'remark-gfm';
import {PREVIEW_CONTENT_CLASS} from '../../utils/markdownCss.ts';
import {markdownSanitizeSchema} from '../../utils/markdownSanitizeSchema.ts';
import {PreviewContainer} from './styleds/preview.styles.ts';

type PluggableList = Options['remarkPlugins'];

const remarkPlugins: PluggableList = [remarkGfm];
// Sanitizing has to be the last step, after the raw HTML is parsed.
const rehypePlugins: PluggableList = [rehypeRaw, [rehypeSanitize, markdownSanitizeSchema]];

interface PreviewProps {
    markdown: string;
    ref?: Ref<HTMLDivElement>;
}

export default function Preview({markdown, ref}: Readonly<PreviewProps>) {
    return (
        <PreviewContainer ref={ref}>
            <div className={PREVIEW_CONTENT_CLASS}>
                <ReactMarkdown remarkPlugins={remarkPlugins} rehypePlugins={rehypePlugins}>
                    {markdown}
                </ReactMarkdown>
            </div>
        </PreviewContainer>
    );
}
