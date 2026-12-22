import styled from 'styled-components';
import {COMPACT_SCREEN_QUERY} from '../../../config/mediaQueries.ts';
import {ActionButton} from './exampleList.styles.ts';

export const CategoryTitle = styled.h3`
    color: ${(props) => props.theme.text};
    margin: 15px auto 8px auto;
    padding-bottom: 5px;
    border-bottom: 1px solid ${(props) => props.theme.secondary};
    font-size: 1.1em;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 90%;

    @media ${COMPACT_SCREEN_QUERY} {
        flex-direction: column;
        gap: 8px;
    }
`;

export const List = styled.ul`
    list-style-type: none;
    padding: 0;
    margin: 0 auto 20px auto;
    width: 90%;
`;

export const DeleteButton = styled(ActionButton)`
    flex: 0 0 40px;
    width: 40px;
    padding: 0;
    background: ${({theme}) => theme.error};
    color: ${({theme}) => theme.onError};
    font-size: 18px;
`;

export const CategoryActions = styled.div`
    display: flex;
    gap: 8px;
    width: 180px;
    margin-left: auto;

    @media ${COMPACT_SCREEN_QUERY} {
        margin-left: 0;
    }
`;

export const FormTitle = styled.h4`
    color: ${(props) => props.theme.text};
    margin: 0;
    text-align: center;
`;

/** Splits the row evenly, so every button has the same width and height. */
export const ButtonContainer = styled.div`
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: 1fr;
    gap: 10px;

    @media (max-width: 640px) {
        grid-auto-flow: row;
    }
`;

export const ErrorMessage = styled.div`
    color: ${({theme}) => theme.error};
    margin: 10px 0;
`;
