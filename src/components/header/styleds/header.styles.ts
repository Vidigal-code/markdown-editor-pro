import styled from 'styled-components';

export const HeaderContainer = styled.header`
    position: relative;
    width: 100%;
    box-sizing: border-box;
    align-self: stretch;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 10px;
    padding: 10px;
    background: ${({theme}) => theme.headerBackground};
    color: ${({theme}) => theme.text};
    font-family: Arial, sans-serif;
    backdrop-filter: blur(12px);
    z-index: 1000;

    nav {
        display: flex;
        justify-content: center;
        width: 100%;
    }

    @media (min-width: 1201px) {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        flex-direction: row;
        justify-content: space-between;
        gap: 16px;
        padding: 12px 24px;

        nav {
            width: auto;
        }
    }

    @media (max-width: 280px) {
        padding: 8px;
    }

    @media (min-width: 1800px) {
        padding: 15px 48px;
        max-width: 100%;
    }
`;

export const Title = styled.h1`
    margin: 0;
    font-size: 24px;
    font-weight: bold;
    color: ${({theme}) => theme.text};
    transition: transform 0.3s ease, color 0.3s ease;

    &:hover {
        transform: scale(1.05);
        color: ${({theme}) => theme.primary};
    }

    @media (max-width: 768px) {
        font-size: 20px;
    }

    @media (max-width: 280px) {
        font-size: 18px;
    }

    @media (min-width: 1800px) {
        font-size: 32px;
    }
`;

export const ControlsContainer = styled.div`
    display: flex;
    gap: 12px;
    width: 100%;
    max-width: 380px;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin: 0 auto;

    @media (min-width: 1201px) {
        width: auto;
        max-width: none;
        margin: 0;
        flex-direction: row;
        gap: 15px;
        flex-wrap: wrap;
    }

    @media (max-width: 480px) {
        gap: 10px;
    }
`;
