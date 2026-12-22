import styled from 'styled-components';

export const DialogContainer = styled.dialog`
    box-sizing: border-box;
    width: min(360px, calc(100vw - 32px));
    max-height: min(560px, calc(100dvh - 32px));
    margin: auto;
    padding: 0;
    overflow: hidden;
    text-align: center;
    color: ${({theme}) => theme.text};
    background: ${({theme}) => theme.background};
    border: 2px solid ${({theme}) => theme.border};
    border-radius: 12px;

    &[open] {
        display: flex;
        flex-direction: column;
    }

    &::backdrop {
        background: rgba(0, 0, 0, 0.6);
    }
`;

export const DialogTitle = styled.h2`
    margin: 0;
    padding: 14px;
    font-size: 18px;
`;

export const DialogList = styled.ul`
    flex: 1;
    min-height: 0;
    margin: 0;
    padding: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    list-style: none;
    border-block: 2px solid ${({theme}) => theme.border};
    scrollbar-width: thin;
    scrollbar-color: ${({theme}) => theme.primary} transparent;
`;

export const DialogCloseButton = styled.button`
    min-height: 48px;
    border: none;
    font: inherit;
    font-weight: bold;
    cursor: pointer;
    color: ${({theme}) => theme.onPrimary};
    background: ${({theme}) => theme.primary};
`;
