import type { User } from "../../generated/prisma/client.ts"
import {db} from "../../prisma/db.ts"
import type { IUserRepository } from "../Interfaces/IUserRepository.ts"


export class PrismaUserRepository implements IUserRepository{

    async findById(id: number): Promise<User | null> {
        return db.user.findUnique({
            where: {id}
        });
    }

    async findByEmail(email: string): Promise<User | null> {
        return db.user.findUnique({
            where: {email}
        });
    }

    async create(data: { name: string; email: string; passwordHash: string; role: "PATIENT"; }): Promise<User> {
        return db.user.create({data: data});
    }
}