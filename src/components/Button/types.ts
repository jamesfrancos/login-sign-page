export interface IButton{
    title:string;
    type?: "button" | "submit" | "reset"
    onClick: () => any;
}
