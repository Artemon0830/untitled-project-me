
 import {RoleEnum} from "../enums/role.enum";

export interface IUser{
    _id:string;
    userName:string;
    age:number;
    email:string;
    password:string;
    phone?:string;
    role:RoleEnum;
    isVerified:boolean;
    isDeleted:boolean;
    createdAt?:Date;
    updatedAt?:Date;
}
export interface ISignUpData  {
    userName:string;
    age:number;
    email:string;
    password:string;
    phone?:string;
}
export interface ISignInData {
    email:string;
    password:string;
}
export type IUserResponse = Omit<IUser, 'password'>;
export interface IUserUpdate {
    userName:string;
    age:number;
    phone:string;
}
export interface IUserCreateDto {
    userName: string;
    email: string;
    password: string;
    age?: number;
    phone?: string;
}

