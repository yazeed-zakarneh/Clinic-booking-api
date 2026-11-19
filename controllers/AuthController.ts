import type { RegisterInput } from "../schemas/authSchema.ts";
import type { IAuthService } from "../services/interfaces/IAuthService.ts";
import type { Request, Response } from "express";

export class AuthController{
    constructor(private authService: IAuthService){}

    register = async(req: Request, res: Response) => {
        const data: RegisterInput = res.locals.validated.body;
        try{
            const patient = await this.authService.register(data);
            res.status(201).json(patient);
        }catch(error: any){
            if(error.message === "EMAIL_IS_EXISTS")
                res.status(409).json({error: "Email is exists"});
        }
    }
}