import { SignInContainer } from "./styles"
import { Link } from "react-router-dom"
import Input from "../../components/Input"
import Button from "../../components/Button"
import { useForm } from "react-hook-form"
import { FaEnvelope } from "react-icons/fa";
import { MdLock } from "react-icons/md";
import { api } from "../../services/api"

type FormData = {
  firstName: string
  lastName: string
  email: string
  password: string
}

export default function SignIn() {
  const {register,handleSubmit,formState: { errors }} = useForm<FormData>()
  const onSubmit = async (data:FormData) => {
    try{
        const validate = await api.get("/users",{params:{email:data.email}})

        if(validate.data.length > 0){
            console.log("E-mail inválido")
            return;
        }

        const response = await api.post("/users",data)
        console.log("Usuário criado:", response.data)
    }catch(error){
        console.error("Erro:", error)
    }
  }

  return (
    <SignInContainer>
        <div id="content">
            <div id="content-left">
                <h1>It's time <br />to change!</h1>
            </div>
            <div id="content-rigth">
                <h1>Create an account</h1>
                <p>Already have an account? <Link to={'/login'}>Log in</Link></p>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Input icon={null} name="firstName" type="text" placeholder="FirstName" register={register} 
                    required="Nome é obrigatório" pattern={{value:/^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/,message:"Apenas letras são permitidas"}} minLength={null} maxLength={null}/>

                    <Input icon={null} name="lastName" type="text" placeholder="LastName" register={register}
                    required="Sobrenome é obrigatório" pattern={{value:/^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/,message:"Apenas letras são permitidas"}} minLength={null} maxLength={null}/>

                    <Input icon={<FaEnvelope color="white" size={20}/>} name="email" type="email" placeholder="E-mail" register={register}
                    required="Email é obrigatório" pattern={{value:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,message:"Email inválido"}} minLength={null} maxLength={null}/>

                    <Input icon={<MdLock color="white" size={20}/>} name="password" type="password" placeholder="Password" register={register}
                    required="Senha é obrigatória" pattern={null} minLength={{value:3 , message:"Mínimo de 3 caracteres"}} maxLength={{value:15 , message:"Máximo de 15 caracteres"}}/>

                    <label>
                        <input type="checkbox"/>
                        <h3>I agree to the <Link to={'/'}>Terms & Conditions</Link></h3>
                    </label>
                    <Button title="Create Account" type="submit" onClick={() => console.log()}/>
                </form>
            </div>
        </div>
    </SignInContainer>
  )
}