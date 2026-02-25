import { useForm } from "react-hook-form"
import { LoginContainer } from "./styles"
import { FaRegCircleUser } from "react-icons/fa6";
import { FaEnvelope } from "react-icons/fa";
import { MdLock } from "react-icons/md";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { api } from "../../services/api";
import { Link } from "react-router-dom";

type FormData = {
  email: string
  password: string
}

export default function Login() {
  const {register,handleSubmit,formState: { errors }} = useForm<FormData>()
  const onSubmit = async (data:FormData)=>{
    try{
      const response = await api.get("/users", {params: {email: data.email}});
      if (response.data.length > 0) {
        const user:FormData = response.data[0];
        if(user.password === data.password){
          console.log("Login realizado!");
        }else{
          console.log("Email ou senha inválidos");
        }
      } else {
        console.log("Email ou senha inválidos");
      }
    }catch (error) {
      console.log("Erro:", error);
    }
  }

  return (
    <LoginContainer>
        <div id="content">
          <FaRegCircleUser color="white" size="200" style={{marginBottom:"10%"}}/>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Input icon={<FaEnvelope color="white" size={20}/>} name="email" type="email" placeholder="E-mail" register={register}
            required="Email é obrigatório" pattern={{value:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,message:"Email inválido"}} minLength={null} maxLength={null}/>

            <Input icon={<MdLock color="white" size={20}/>} name="password" type="password" placeholder="Password" register={register}
            required="Senha é obrigatória" pattern={null} minLength={{value:3 , message:"Mínimo de 3 caracteres"}} maxLength={{value:15 , message:"Máximo de 15 caracteres"}}/>
            <div id="options">
                <label>
                  <input type="checkbox"/>
                   <h3>Remember me</h3>
                </label>
                <h3>Forgot Password?</h3>
            </div>
            <Button title="Login" type="submit" onClick={() => console.log()}/>
          </form>
          <h3 id="sign-in">Don't have an account? <Link to={'/sign'}>Sign in</Link></h3>
        </div>
    </LoginContainer>
  )
}
