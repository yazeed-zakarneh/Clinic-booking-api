import bcrypt from "bcryptjs";
import type { IPasswordHasher } from "../interfaces/IPasswordHasher.ts";

export class PasswordHasher implements IPasswordHasher{
    async hash(password: string): Promise<string> {
        return bcrypt.hash(password, 12);
    }
    compare(password: string, passwordHash: string): Promise<boolean> {
        return bcrypt.compare(password, passwordHash);
    }

}