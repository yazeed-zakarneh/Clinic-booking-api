import type { Request, Response, NextFunction } from "express";
import type { ITokenService } from "../services/interfaces/ITokenService.ts";
import type { TokenPayload } from "../types/TokenPayload.ts";

export const authenticate = (tokenService: ITokenService) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const authHeader = req.headers.authorization;

        if(!authHeader || !authHeader.startsWith("Bearer "))
            return res.status(401).json({error: "Authentication required"});

        const token = authHeader.split(" ")[1];

        if(!token)
            return res.status(401).json({error: "Invalid authentication header"});

        try{
            const payload: TokenPayload = tokenService.verify(token);
            res.locals.user = payload;
            next();
        }catch{
            res.status(401).json({error: "Invalid or expired token"});
        }
    }
}