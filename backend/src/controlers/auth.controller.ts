import {NextFunction, Request, Response} from "express";
import { ISignInData, ISignUpData} from "../interfaces/user.interface";
import {authService} from "../service/auth.service";
import {ITokenPayload} from "../interfaces/token.interface";


class AuthController{

    async signUp(req: Request, res: Response,next:NextFunction) {
        try {
            const dto = req.body as ISignUpData;
            const result = await authService.signUp(dto);
            res.status(201).json(result)
        } catch (e) {
            next(e)
        }
    }

    async signIn(req: Request, res: Response,next:NextFunction) {
        try {
            const dto = req.body as ISignInData;
            const result = await authService.signIn(dto);
            res.status(201).json(result)
        } catch (e) {
            next(e)
        }
    }
    public async refresh(req: Request, res: Response, next: NextFunction) {
        try {
            const token = res.locals.refreshToken as string;
            const jwtPayload = res.locals.jwtPayload as ITokenPayload;

            const result = await authService.refresh(token, jwtPayload);
            res.status(201).json(result);
        } catch (e) {
            next(e);
        }
    }
    async logout(req:Request,res:Response,next:NextFunction){
        try {
            const tokenId = res.locals.tokenId as string;
            const jwtPayload = res.locals.jwtPayload as ITokenPayload;
            const result = await authService.logout(tokenId,jwtPayload);
            res.status(201).json(result)
        }
        catch (e) {
            next(e)
        }
    }
}
export const authController = new AuthController();