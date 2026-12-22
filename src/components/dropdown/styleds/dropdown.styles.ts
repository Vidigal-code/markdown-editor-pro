import styled from 'styled-components';
import {COMPACT_SCREEN_QUERY} from '../../../config/mediaQueries.ts';

export const DropdownContainer = styled.div`
    position: relative;
    width: 100%;
    max-width: 360px;
    flex: 1 1 100%;
    font-family: inherit;

    @media (min-width: 1201px) {
        width: clamp(160px, 12vw, 200px);
        max-width: none;
        flex: 0 0 clamp(160px, 12vw, 200px);
    }
`;

export const DropdownToggle = styled.button`
    width: 100%;
    font-family: inherit;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 8px 16px;
    min-height: 42px;
    box-sizing: border-box;
    font-size: 16px;
    font-weight: 500;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.6s ease-in-out;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;

    background-color: transparent;
    color: ${({theme}) => theme.text};
    border: 2px solid ${({theme}) => theme.text};

    @media ${COMPACT_SCREEN_QUERY} {
        position: relative;
        justify-content: center;
        padding: 8px 40px;
    }

    @media screen and (max-width: 280px) {
        padding: 6px 32px;
        font-size: 14px;
        height: 40px;
    }
`;

export const DropdownArrow = styled.span<{ $isOpen: boolean }>`
    width: 0;
    height: 0;
    border-left: 6px solid transparent;
    border-right: 6px solid transparent;
    border-top: 6px solid ${({theme}) => theme.text};
    transform: ${({$isOpen}) => ($isOpen ? 'rotate(180deg)' : 'rotate(0)')};
    transition: transform 0.3s ease;
    margin-left: 10px;

    @media ${COMPACT_SCREEN_QUERY} {
        position: absolute;
        right: 16px;
    }

    ${DropdownToggle}:hover & {
        border-top-color: ${({theme}) => theme.primary};
    }
`;

export const DropdownList = styled.ul`
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    max-height: min(60vh, 360px);
    overflow-y: auto;
    margin: 6px 0 0;
    padding: 0;
    list-style: none;
    border-radius: 8px;
    background-color: ${({theme}) => theme.secondary};
    z-index: 1200;
    text-align: center;
    box-sizing: border-box;
    scrollbar-width: thin;
    scrollbar-color: ${({theme}) => theme.primary} transparent;
    border: 2px solid ${({theme}) => theme.border};
`;

export const DropdownItem = styled.button`
    display: block;
    width: 100%;
    border: none;
    font-family: inherit;
    padding: 10px 20px;
    font-size: 14px;
    font-weight: bold;
    white-space: nowrap;
    cursor: pointer;
    transition: all 0.3s ease;
    color: ${({theme}) => theme.text};
    background: ${({theme}) => theme.secondary};

    &[aria-current='true'] {
        box-shadow: inset 4px 0 0 ${({theme}) => theme.primary};
        text-decoration: underline;
    }

    &:hover,
    &:focus-visible {
        background: ${({theme}) => theme.primary};
        color: ${({theme}) => theme.onPrimary};
        outline: none;
    }

    li:not(:last-child) > & {
        border-bottom: 2px solid ${({theme}) => theme.border};
    }

    @media (max-width: 280px) {
        padding: 6px 12px;
        font-size: 12px;
    }
`;
