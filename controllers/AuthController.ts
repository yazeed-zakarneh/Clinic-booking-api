import type { loginInput, RegisterInput } from "../schemas/authSchema.ts";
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
            if(error.message === "EMAIL_ALREADY_EXISTS")
                return res.status(409).json({error: "Email already exists"});

            res.status(500).json({error: "Internal server error"});
        }
    }

    login = async(req: Request, res: Response) => {
        const data: loginInput = res.locals.validated.body;
        
        try{
            const result = await this.authService.login(data);
            res.status(200).json(result);

        }catch(error: any){
            if(error.message === "INVALID_CREDENTIALS")
                return res.status(401).json({error: "Invalid email or password"});
            
            res.status(500).json({error: "Internal server error"});
        }
    }
}