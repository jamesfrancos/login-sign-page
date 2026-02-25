import styled from 'styled-components'

export const ButtonContainer = styled.button`
    border: none;
    border-radius: 8px;
    font-size: 14px;
    background-color:#2c241e;
    color:white;
    width:60%;
    transition: background-color 0.3s;

    h1{
      padding: 3% 2%;
    }

    &:hover{
      cursor:pointer;
      background-color: #3e332a;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
    }
`