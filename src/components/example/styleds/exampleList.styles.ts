import styled from 'styled-components';

export const ExampleListContainer = styled.div`
    border-radius: 4px;
    padding: 15px;
    max-height: 400px;
    overflow-y: auto;
    background: ${(props) => props.theme.background};
    text-align: center;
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
    padding: 8px 12px 8px 20px;
    border: none;
    background: transparent;
    color: ${({theme}) => theme.text};
    font: inherit;
    font-size: 0.9em;
    cursor: pointer;
`;
