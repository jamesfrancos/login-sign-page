import styled from 'styled-components';

export const SignInContainer = styled.div`

    #content{
       margin-top:10%;
       display:flex;
       flex-direction:row;
       justify-content:space-between;
    }

    #content-left{
       color:white;
       font-size:40px;
       margin-left:10%;
    }

    #content-rigth{
       display:flex;
       flex-direction:column;
       color:white;
       margin-right: 25%;
       width:20%;

       p{
        margin: 2% 0%;
       }
       
       label{
        display:flex;
        flex-direction:row;
        margin-bottom:2%;

        h3{
        margin-left:1%;
        }
       }

       form{
        display:flex;
        flex-direction:column;

        Button{
         margin: 0 auto;
        }
       }
    }
`