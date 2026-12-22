import styled from 'styled-components';

/** Same side spacing as the scrollable example lists, so the fields line up with them. */
export const SelectorContainer = styled.div`
    padding: 0 15px;
    overflow-y: auto;
    scrollbar-gutter: stable both-edges;
    scrollbar-width: thin;
`;

export const Message = styled.div<{ $isError: boolean }>`
    padding: 10px;
    border-radius: 4px;
    background: ${({$isError}) => $isError ?  '#ffebee' : '#e8f5e9'};
    color: ${({$isError}) => $isError ?  '#c62828' :  '#2e7d32'};
`;

export const SelectedExample = styled.div`
    padding: 12px;
    border: 1px dashed ${(props) => props.theme.border};
    border-radius: 4px;
    background: ${(props) =>  props.theme.background};
`;

export const Title = styled.h4`
    color: ${(props) => props.theme.text};
    margin: 0 0 10px 0;
`;
