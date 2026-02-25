import styled from 'styled-components'

export const InputContainer = styled.div`
    display:flex;
    flex-direction:row;
    background-color:transparent;
    border: 0;
    border-bottom:2px solid white;
    margin-bottom:3%;

    input{
      background-color:transparent;
      width:100%;
      border:none;
      color:white;
      width:100%;
      font-size:20px;
      box-sizing:border-box;
      outline: none;
    }

    input::placeholder{
      color:white;
    }

    input::focus{
      outline: none;
    }

    #icon{
      display:flex;
      justify-content:center;
      align-items:center;
      margin-right:1.5%;
    }
`