import type { IUserRepository } from "../../repositories/Interfaces/IUserRepository.ts";
import type { RegisterInput, loginInput } from "../../schemas/authSchema.ts";
import type { IAuthService } from "../interfaces/IAuthService.ts";
import type { IPasswordHasher } from "../interfaces/IPasswordHasher.ts";
import type { ITokenService } from "../interfaces/ITokenService.ts";


export class AuthService implements IAuthService{

    constructor(
        private userRepository: IUserRepository,
        private passwordHasher: IPasswordHasher,
        private tokenService: ITokenService
    ){}
    
    async register(data: RegisterInput): Promise<{ id: number; name: string; email: string; role: string; }> {

        const existingUser = await this.userRepository.findByEmail(data.email);

        if(existingUser)
            throw new Error("EMAIL_ALREADY_EXISTS");

        const passwordHash = await this.passwordHasher.hash(data.password);
        try{
            const user = await this.userRepository.create({
                name: data.name,
                email: data.email,
                passwordHash: passwordHash,
                role: "PATIENT"
            });

            return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
            };
        }catch(error: any){
            if(error.code === "P2002")
                throw new Error("EMAIL_IS_EXISTS");
            throw error;
        }

        
    }


    async login(data: loginInput): Promise<{ token: string; }> {
        
        const user = await this.userRepository.findByEmail(data.email);

        if(!user)
            throw new Error("INVALID_CREDENTIALS");

        const passwordValid = await this.passwordHasher.compare(data.password, user.passwordHash);

        if(!passwordValid)
            throw new Error("INVALID_CREDENTIALS");

        const token = this.tokenService.generate({
            userId: user.id,
            role: user.role
        });

        return {token};
    }

    
}