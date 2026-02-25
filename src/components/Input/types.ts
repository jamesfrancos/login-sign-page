export interface Iinput{
    icon:React.ReactNode | null;
    type:string;
    name:string;
    register:any;
    placeholder:string;
    required: boolean | string | null;
    pattern:{
        value:RegExp | null;
        message:string | null;
    } | null
    minLength: {
      value: number
      message: string
    } | null
    maxLength: {
      value: number
      message: string
    } | null
}