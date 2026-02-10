import React,{FC} from "react";
import { useForm } from "react-hook-form";
import { IUser, IUserUpdate } from "../models/IUserWithTokens";
import { usersService } from "../services/user.service.api";
import { useNavigate } from "react-router";
import '../index.css'
interface IProps {
  user: IUser;
  onSuccess: (user: IUser) => void;
  onCancel: () => void;
}
const UpdateUserFormComponent:FC<IProps> = ({user,onCancel,onSuccess}) => {
  const {
    handleSubmit,
    register,
    formState: { errors, isValid },
  } = useForm<IUserUpdate>({ mode: "all",defaultValues:{
    
    userName: user.userName,
    age: user.age,
    phone: user.phone

  } });

  const navigate= useNavigate()
  const onSubmit = async (data:IUserUpdate) => {
    try {
      const response = await usersService.updateMe(data);
      onSuccess(response.data)
     navigate('/users/me')
      
    } catch (error) {
    alert("Update failed");
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <label>
        userName:
        <input type="text" {...register("userName", { required: true })} />
        {errors.userName && <span>User name is required</span>}
      </label>

      <label>
        age:
        <input type="number" {...register("age",{required:false})} />
      </label>

      <label>
        phone:
        <input type="text" {...register("phone",{required:false, pattern: {
      value: /^\+?[0-9]{10,15}$/,
      message: "Phone must be in international format (e.g. +380...)",
    },})} />
      </label>

      <button type="submit" disabled={!isValid}>
        Update Me
      </button>
       <button type="button" onClick={onCancel}>
        Cancel
      </button>
    </form>
  );
};

export default UpdateUserFormComponent;
