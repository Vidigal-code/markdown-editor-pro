import type {Language} from '../type/Interface.ts';
import {downloadTextFile, toSafeBaseName} from '../utils/file.ts';
import {getMarkdownCss} from '../utils/markdownCss.ts';

const PRINT_URL_LIFETIME_MS = 60_000;

interface ExportOptions {
    previewElement: HTMLElement;
    fileName: string;
    language: Language;
}

const AUTO_PRINT_SCRIPT = `<script>
    (function () {
      var IMAGE_TIMEOUT_MS = 5000;

      var pendingImages = Array.from(document.images)
        .filter(function (image) { return !image.complete; })
        .map(function (image) {
          return new Promise(function (resolve) {
            image.addEventListener('load', resolve, { once: true });
            image.addEventListener('error', resolve, { once: true });
            setTimeout(resolve, IMAGE_TIMEOUT_MS);
          });
        });

      Promise.all(pendingImages).then(function () {
        requestAnimationFrame(function () {
          window.focus();
          window.print();
        });
      });
    })();
  </script>`;

const buildDocumentHtml = (
    {previewElement, fileName, language}: ExportOptions,
    {maxWidth, head = '', script = ''}: { maxWidth: string; head?: string; script?: string }
): string => {
    const content = document.createElement('div');
    content.className = 'pdf-export';
    content.innerHTML = previewElement.innerHTML;

    return `<!doctype html>
<html lang="${language}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  ${head}
  <title>${toSafeBaseName(fileName)}</title>
  <style>
    @page {
      size: A4;
      margin: 12mm;
    }

    html,
    body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }

    .pdf-export {
      box-sizing: border-box;
      width: 100%;
      max-width: ${maxWidth};
      margin: 0 auto;
      padding: 0;
      background: #ffffff;
    }

    ${getMarkdownCss('.pdf-export')}

    .pdf-export :is(h1, h2, h3, h4, h5, h6) {
      break-after: avoid-page;
      break-inside: avoid-page;
    }

    .pdf-export :is(li, pre, blockquote, table, img) {
      break-inside: avoid-page;
    }
  </style>
</head>
<body>
  ${content.outerHTML}
  ${script}
</body>
</html>`;
};

/** Opens a print-ready copy of the preview in a new tab. */
export const openPrintablePreview = (options: ExportOptions): void => {
    const html = buildDocumentHtml(options, {
        maxWidth: '100%',
        // Blob documents have no base URL of their own, so relative images need the one of the app.
        head: `<base href="${document.baseURI}" />`,
        script: AUTO_PRINT_SCRIPT,
    });
    const url = URL.createObjectURL(new Blob([html], {type: 'text/html;charset=utf-8'}));

    if (!window.open(url, '_blank')) {
        URL.revokeObjectURL(url);
        throw new Error('The browser blocked the print tab');
    }

    setTimeout(() => URL.revokeObjectURL(url), PRINT_URL_LIFETIME_MS);
};

export const downloadPreviewHtml = (options: ExportOptions): void => {
    downloadTextFile(
        buildDocumentHtml(options, {maxWidth: '190mm'}),
        `${toSafeBaseName(options.fileName)}.html`,
        'text/html'
    );
};
