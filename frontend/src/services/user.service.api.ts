import axios, {AxiosResponse} from "axios";
import {IProductArticle, IProductArticleWithUser, IProductCreateArticle} from "../models/IArticle-interface";
import {retriveLocalStorage} from "../helpers/helpers";
import {IUser, IUserUpdate, IUserWithTokens} from "../models/IUserWithTokens";
import { I } from "react-router/dist/development/instrumentation-Unc20tLk";
import { data } from "react-router";

const axiosInstance=axios.create({
    baseURL: '/api',
})
axiosInstance.interceptors.request.use(request=>{
 const stored = retriveLocalStorage<IUserWithTokens>('user');
 if(stored?.tokens?.accessToken){
    request.headers.Authorization = `Bearer ${stored.tokens.accessToken}`
 }
    return request
})
const authService={
    async logout(){
        const response = await axiosInstance.post('/auth/logout')
        return response.data
    }
}



    const usersService = {
        async getAllUsers(): Promise<AxiosResponse<IUser[]>> {
            return await axiosInstance.get('/users');
        },
        async getUser(userId: string): Promise<AxiosResponse<IUser>> {
            return await axiosInstance.get(`/users/${userId}`);
        },
        async getMe(): Promise<AxiosResponse<IUser>> {
            return await axiosInstance.get('/users/me');
        },
        async updateMe(data:IUserUpdate): Promise<AxiosResponse<IUser>> {
            return await axiosInstance.put('/users/me', data);
        },
        async deleteMe(): Promise<AxiosResponse<void>> {
            return await axiosInstance.delete('/users/me');
        }
    };


const articleService = {
    async getAllArticles(): Promise<AxiosResponse<IProductArticle[]>> {
        return await axiosInstance.get('/articles');

    },
    async getArticleById(articleId: string): Promise<IProductArticle> {
    const { data } = await axiosInstance.get<IProductArticle>(
        `/articles/${articleId}`
    );
    return data;
    },
    async createArticle(data: IProductCreateArticle): Promise<IProductArticleWithUser> {
        try {
            const response = await axiosInstance.post<IProductArticleWithUser>(
                '/articles/create',
                data
            )
            return response.data
        } catch (error) {
            console.error(error)
            throw error
        }
    }

};






export {usersService,articleService,authService}





