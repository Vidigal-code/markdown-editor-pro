export const PREVIEW_CONTENT_CLASS = 'markdown-preview-content';

/** Base typography shared by the live preview and the exported documents. */
export const getMarkdownCss = (scopeSelector: string): string => {
    const root = `${scopeSelector} .${PREVIEW_CONTENT_CLASS}`;

    return `
${root} {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  line-height: 1.6;
}
${root} :is(h1, h2, h3, h4, h5, h6) {
  margin-top: 24px;
  margin-bottom: 16px;
  line-height: 1.25;
}
${root} p { margin: 16px 0; }
${root} pre {
  padding: 16px;
  border-radius: 6px;
  overflow: auto;
  white-space: pre-wrap;
  overflow-wrap: break-word;
}
${root} code {
  padding: 0.2em 0.4em;
  border-radius: 4px;
}
${root} table {
  width: 100%;
  border-collapse: collapse;
  display: block;
  overflow-x: auto;
}
${root} :is(th, td) {
  border: 1px solid #d0d7de;
  padding: 12px 16px;
}
${root} img {
  max-width: 100%;
  height: auto;
}
`;
};
