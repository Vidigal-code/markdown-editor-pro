import {createGlobalStyle} from 'styled-components';

export interface AppTheme {
    background: string;
    headerBackground: string;
    footerBackground: string;
    text: string;
    primary: string;
    onPrimary: string;
    secondary: string;
    border: string;
    scrollbar: string;
    scrollbarThumb: string;
    scrollbarTrack: string;
    blockquote: string;
    codeBackground: string;
    codeText: string;
    link: string;
    error: string;
    onError: string;
}

declare module 'styled-components' {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    export interface DefaultTheme extends AppTheme {}
}

export const GlobalStyles = createGlobalStyle`
    body {
        background: ${({theme}) => theme.background};
        color: ${({theme}) => theme.text};
        transition: all 0.3s ease;
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        font-family: Arial, sans-serif;
        display: block;
        min-height: 100vh;
        overflow-x: hidden;
    }

    body:has(dialog[open]) {
        overflow: hidden;
    }

    #root {
        width: 100%;
        min-height: 100vh;
    }

    @media (min-width: 1920px) {
        body {
            font-size: 1.2rem;
            padding: 20px;
        }
    }

    @media (max-width: 768px) {
        body {
            font-size: 0.9rem;
            padding: 10px;
        }
    }
`;
