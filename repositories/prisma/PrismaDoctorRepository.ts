import { constants } from "node:buffer";
import type { Doctor } from "../../generated/prisma/client.ts"
import {db} from "../../prisma/db.ts"
import type { IDoctorRepository } from "../Interfaces/IDoctorRepository.ts"

export class PrismaDoctorRepositroy implements IDoctorRepository{
    async findById(id: number): Promise<Doctor | null> {
        return db.doctor.findUnique({where: {id}});
    }

    async findByUserId(id: number): Promise<Doctor | null> {
        return db.doctor.findUnique({where: {userId: id}});
    }

    async findAll(specialty? : string) {
        return await db.doctor.findMany({
            where: specialty? {specialty: specialty} : {},
            include: {
                user:{
                    select:{
                        name: true,
                    }
                }
            }
        });
    }
    
}