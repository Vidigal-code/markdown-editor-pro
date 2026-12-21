import styled from 'styled-components';

export const CategoryTitle = styled.h3`
    color: ${(props) => props.theme.text};
    margin: 15px auto 8px auto;
    padding-bottom: 5px;
    border-bottom: 1px solid ${(props) => props.theme.secondary};
    font-size: 1.1em;
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 90%;
`;

export const List = styled.ul`
    list-style-type: none;
    padding: 0;
    margin: 0 auto 20px auto;
    width: 90%;
`;

export const Button = styled.button`
    background-color: ${(props) => props.theme.primary};
    color: ${({theme}) => theme.onPrimary};
    border: none;
    border-radius: 4px;
    padding: 5px 10px;
    cursor: pointer;
    font-size: 0.8em;
    margin-left: 5px;
    text-align: center;

    &:hover {
        opacity: 0.9;
    }
`;

export const DeleteButton = styled(Button)`
    background-color: ${({theme}) => theme.error};
    color: ${({theme}) => theme.onError};
    padding: 2px 5px;
    font-size: 0.7em;
`;

export const InputField = styled.input`
    padding: 2px;
    margin: 5px auto;
    border: 1px solid ${(props) => props.theme.border};
    border-radius: 4px;
    background-color: ${(props) => props.theme.background};
    color: ${(props) => props.theme.text};
    width: 90%;
    display: block;
    text-align: center;

    &:focus {
        border-color: ${({theme}) => theme.primary};
        outline: none;
        box-shadow: 0 0 0 2px ${({theme}) => theme.primary};
    }
`;

export const FormContainer = styled.div`
    margin: 15px auto;
    padding: 10px;
    border-radius: 4px;
    width: 90%;
    text-align: center;
`;

export const FormTitle = styled.h4`
    color: ${(props) => props.theme.text};
    margin: 0 0 10px 0;
    text-align: center;
`;

export const ButtonContainer = styled.div`
    flex-wrap: wrap;
    display: flex;
    justify-content: center;
    margin-top: 10px;
    gap: 10px;
`;

export const ErrorMessage = styled.div`
    color: ${({theme}) => theme.error};
    margin: 10px 0;
`;
