import {BrowserRouter,Routes,Route} from "react-router-dom";
import Login from './pages/Login';
import SignIn from "./pages/Sign in";
import Home from "./pages/Home";

function App() {
  return (
     <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path='/login' element={<Login />}/>
        <Route path='/sign' element={<SignIn />}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
