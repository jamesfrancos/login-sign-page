import { InputContainer } from "./styles"
import type { Iinput } from "./types"

export default function Input({icon,name,type,register,placeholder,required,pattern,minLength,maxLength}:Iinput) {
  return (
    <InputContainer>
       <div id="icon">{icon}</div>
       <input type={type} placeholder={placeholder}
        {...register(name, {
          required: required,
          pattern: pattern,
          minLength: minLength,
          maxLength: maxLength
        })}></input>
    </InputContainer>
  )
}
