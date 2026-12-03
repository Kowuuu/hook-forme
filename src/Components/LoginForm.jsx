import {useState} from "react";
import {useForm} from "react-hook-form";
import {EmailValidator} from "../Validators/EmailValidator";
import {PasswordValidator} from "../Validators/PasswordValidator";


export const LoginForm=()=>{

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm()

    const formSubmitted=(formData)=>{console.log(formData)}

    const [password,setPassword]=useState('');
    const [passwordError,setPasswordError]=useState('');

    const[email,setEmail]=useState('');
    const changePassword=(newPassword)=>{
        newPassword=newPassword.trim()
        if(newPassword!=='' && newPassword.length>=3 && newPassword.length<=10){
            setPasswordError("");
            setPassword(newPassword);
        }else{
            setPasswordError("Morate uneti validnu sifru");
        }
    };
   return(
    <>
    <form onSubmit={handleSubmit(formSubmitted)}>

        {errors.email && <p>{errors.email.message}</p>}
        <input {...register('email', EmailValidator )} type="text" placeholder="Unesite vas email"/>
        <p>{passwordError}</p>
        {errors.password && <p>{errors.password.message}</p>}
        <input {...register("password", PasswordValidator)} type="password" placeholder="Unesite Password"/>
        <button>Login</button>
    </form>
    </>
   )
};