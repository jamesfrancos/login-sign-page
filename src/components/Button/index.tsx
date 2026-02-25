import { ButtonContainer } from "./styles"
import type { IButton } from "./types"

export default function Button({title,type,onClick}:IButton) {
  return (
    <ButtonContainer type={type} onClick={onClick}><h1>{title}</h1></ButtonContainer>
  )
}
