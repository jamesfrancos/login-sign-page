import styled from 'styled-components'

export const LoginContainer = styled.div`
    display:flex;
    align-items:center;
    justify-content:center;
    width:100%;
    height:100%;

    #content{
      display:flex;
      flex-direction:column;
      align-items:center;
      justify-content:center;
      margin-top:8%;
      width:25%;
    }

    #content form{
       width:100%;
       display:flex;
       flex-direction:column;
    }

    #content form Button{
      margin: 0 auto;
    }

    #options{
      display:flex;
      flex-direction:row;
      color:white;
      justify-content:space-between;
      margin: 5% 0;
    }

    #options label{
       display:flex;
       flex-direction:row;
    }

    #options label h3{
       margin-left:5%;
       white-space: nowrap;
    }

    #sign-in{
     color:white;
     margin-top:3%;
    }
`