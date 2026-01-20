import {NextFunction, Request, Response} from "express";
import {ApiError} from "../errors/api-error";
import {tokenService} from "../service/token.service";
import {TokenTypeEnum} from "../enums/token.type.enum";
import {tokenRepository} from "../repositories/token.repository";

class AuthMiddleware {
    public async checkAccessToken(req:Request,res:Response,next:NextFunction){
        try {
            const header = req.headers.authorization;
            if(!header){
              throw new ApiError("Token is not provided", 401)
            }
            const accessToken =header.split("Bearer ")[1];

            const payload= await tokenService.verifyToken(
                accessToken,TokenTypeEnum.ACCESS
            )
            const pair =await tokenRepository.findByParams({accessToken});
            if(!pair){
                throw new ApiError('Token is not valid',401)
            }

            res.locals.tokenId=pair._id;
            res.locals.jwtPayload=payload;
            next()
        }
        catch (e) {
            next(e)
        }
    }
    public async checkRefreshToken(
        req: Request,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const header = req.headers.authorization;
            if (!header) {
                throw new ApiError("Token is not provided", 401);
            }

            const refreshToken = header.split("Bearer ")[1];
            console.log(res.locals.refreshToken)
            console.log(res.locals.jwtPayload)
            const payload = await tokenService.verifyToken(
                refreshToken,
                TokenTypeEnum.REFRESH,
            );

            const pair = await tokenRepository.findByParams({refreshToken});
            if (!pair) {
                throw new ApiError("Token is not valid", 401);
            }
            console.log("refresh",res.locals.refreshToken)
            console.log(res.locals.jwtPayload)

            res.locals.refreshToken = refreshToken;
            res.locals.userId = payload.userId;
            res.locals.jwtPayload = payload;

            next();
        } catch (e) {
            next(e);
        }
    }

}

export const authMiddleware =new AuthMiddleware();