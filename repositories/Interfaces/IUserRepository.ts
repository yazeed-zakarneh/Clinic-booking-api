import type { User } from "../../generated/prisma/client.js";

export interface IUserRepository{

    findByEmail(email: string): Promise<User | null>;

    create(data: {name: string, email: string, passwordHash: string, role: "PATIENT"}): Promise<User>;
}