import { createGlobalStyle } from "styled-components";

export default createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Open+Sans:ital,wght@0,300..800;1,300..800&display=swap');
   *{
      margin:0;
      padding:0;
   }

   body{
      background: linear-gradient(135deg, #425e65 0%, #a44f33 50%, #44211a 100%);
      background-repeat: no-repeat;
      background-attachment: fixed;
      font-family:'Open Sans',sans-serif;
   }
`