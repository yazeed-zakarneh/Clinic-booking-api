import type { loginInput, RegisterInput } from "../../schemas/authSchema.ts";

export interface IAuthService{

    register(data: RegisterInput): Promise<{
        id: number;
        name: string;
        email: string;
        role: string;
    }>;

    login(data: loginInput): Promise<{token: string}>;
}