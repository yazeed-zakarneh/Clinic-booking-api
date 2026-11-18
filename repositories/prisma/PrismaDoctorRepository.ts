import type { Doctor } from "../../generated/prisma/client.ts"
import {db} from "../../prisma/db.ts"
import type { IDoctorRepository } from "../Interfaces/IDoctorRepository.ts"

export class PrismaDoctorRepositroy implements IDoctorRepository{
    async findById(id: number): Promise<Doctor | null> {
        return db.doctor.findUnique({where: {id}});
    }
    async findAll(): Promise<Doctor[]> {
        return db.doctor.findMany();
    }
    async create(data: { userId: number; specialty: string }): Promise<Doctor> {
        return db.doctor.create({data: data});
    }
    
}