import styled from 'styled-components';

export const HomeContainer = styled.div`
   display:flex;
   justify-content:center;
   align-items:center;

   #content{
    display:flex;
    flex-direction:column;
    width:10%;
    margin-top:10%;
    justify-content:center;
    align-items:center;

    #title{
     font-size:70px;
     color:white;
    }

    Button{
     margin: 2% 0;
     width: 250px;
     height: 100px;
     font-size:25px;
    }
   }
`