import { HomeContainer } from "./styles"
import { useNavigate } from "react-router-dom"
import Button from "../../components/Button"

export default function Home() {
  const navigate = useNavigate();

  return (
    <HomeContainer>
        <div id="content">
            <h1 id="title">Welcome!</h1>
            <Button type="button" title="Login" onClick={() => navigate('/login')} />
            <Button type="button" title="Sign in" onClick={() => navigate('/sign')}/>
        </div>
    </HomeContainer>
  )
}
