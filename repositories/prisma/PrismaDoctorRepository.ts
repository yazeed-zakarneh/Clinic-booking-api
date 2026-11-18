import { constants } from "node:buffer";
import type { Doctor } from "../../generated/prisma/client.ts"
import {db} from "../../prisma/db.ts"
import type { IDoctorRepository } from "../Interfaces/IDoctorRepository.ts"

export class PrismaDoctorRepositroy implements IDoctorRepository{
    async findById(id: number): Promise<Doctor | null> {
        return db.doctor.findUnique({where: {id}});
    }
    async findAll(specialty? : string): Promise<Doctor[]> {
        return db.doctor.findMany({
            where: specialty? {specialty: specialty} : {},
            include: {
                user:{
                    select:{
                        id: true,
                        name: true,
                        email: true,
                    }
                }
            }
            
        });
    }
    async create(data: { userId: number; specialty: string }): Promise<Doctor> {
        return db.doctor.create({data: data});
    }
    
}