import React from "react";
import {useForm} from "react-hook-form";
import {signIn} from "../services/backend.app.servise";
import {ISignInData} from "../models/IUserWithTokens";
import {useNavigate} from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const FormSignInComponent = () => {

    const {
        handleSubmit,
        register,
        formState: { errors, isValid }
    } = useForm<ISignInData>({mode: "all",});
    let{login}=useAuth()
     let navigate = useNavigate();
    const customerData = async (data: ISignInData) => {
        try {
            const response = await signIn(data)
            const {user,tokens}=response
            login({email:user.email})
            localStorage.setItem("accessToken", tokens.accessToken);
            localStorage.setItem("refreshToken", tokens.refreshToken);
            navigate('/users/me');
            console.log(data);
        } catch (e) {

        }
    };

    return (
        <form onSubmit={handleSubmit(customerData)}>
            <label>
                Email:
                <input type="email" {...register("email",{required:true})} />
                {errors.email && <span>{errors.email.message}</span>}
            </label>

            <label>
                Password:
                <input type="password" {...register("password",{required:true})} />
                {errors.password && <span>{errors.password.message}</span>}
            </label>

            <button type="submit" disabled={!isValid}>
                Sign In
            </button>
        </form>
    );
};

export default FormSignInComponent;
