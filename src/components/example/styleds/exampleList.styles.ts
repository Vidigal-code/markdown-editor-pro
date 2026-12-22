import styled from 'styled-components';

export const ExampleListContainer = styled.div`
    border-radius: 4px;
    padding: 15px;
    max-height: 400px;
    overflow-y: auto;
    background: ${(props) => props.theme.background};
    text-align: center;
    scrollbar-gutter: stable both-edges;
    scrollbar-width: thin;
    scrollbar-color: ${(props) => props.theme.scrollbarThumb} ${(props) => props.theme.scrollbarTrack};

    ::-webkit-scrollbar {
        width: 8px;
    }

    ::-webkit-scrollbar-track {
        background-color: ${(props) => props.theme.scrollbarTrack};
    }

    ::-webkit-scrollbar-thumb {
        background-color: ${(props) => props.theme.scrollbarThumb};
    }
`;

export const CategoryTitle = styled.h3`
    color: ${(props) => props.theme.text};
    margin: 15px 0 8px 0;
    padding-bottom: 5px;
    border-bottom: 1px solid ${(props) => props.theme.secondary};
    font-size: 1.1em;
`;

export const List = styled.ul`
    list-style-type: none;
    padding: 0;
    margin: 0 0 20px 0;
`;

export const ExampleItem = styled.li`
    /* Balances the delete button, so the title stays centered. */
    &:has(button + button) {
        padding-left: 40px;
    }

    display: flex;
    align-items: center;
    margin: 4px 0;
    border-radius: 4px;
    transition: all 0.2s ease;

    &:hover {
        background-color: ${({theme}) => theme.secondary};
        transform: translateX(3px);
    }
`;

export const ExampleButton = styled.button`
    flex: 1;
    padding: 8px 12px;
    border: none;
    background: transparent;
    color: ${({theme}) => theme.text};
    font: inherit;
    font-size: 0.9em;
    cursor: pointer;
`;

export const ActionButton = styled.button`
    box-sizing: border-box;
    width: 100%;
    min-height: 40px;
    padding: 8px 12px;
    border: none;
    border-radius: 6px;
    background: ${({theme}) => theme.primary};
    color: ${({theme}) => theme.onPrimary};
    font-family: inherit;
    font-size: 14px;
    font-weight: 600;
    line-height: 1.2;
    cursor: pointer;

    &:hover:not(:disabled) {
        filter: brightness(1.1);
    }

    &:disabled {
        opacity: 0.7;
        cursor: not-allowed;
    }
`;

export const TextField = styled.input`
    box-sizing: border-box;
    width: 100%;
    min-height: 40px;
    padding: 8px 12px;
    border: 1px solid ${({theme}) => theme.border};
    border-radius: 6px;
    background: ${({theme}) => theme.background};
    color: ${({theme}) => theme.text};
    font-family: inherit;
    font-size: 14px;
    text-align: center;

    &:focus {
        border-color: ${({theme}) => theme.primary};
        outline: none;
        box-shadow: 0 0 0 2px ${({theme}) => theme.primary};
    }
`;

export const FormContainer = styled.div`
    display: grid;
    gap: 10px;
    margin: 15px 0;
    text-align: center;
`;
