import type {Doctor} from "../../generated/prisma/client.js"
import type { DoctorOutput } from "../../schemas/doctorSchema.ts";

export interface IDoctorRepository{

    findById(id: number): Promise<Doctor | null>;

    findAll(specialty? : string): Promise<DoctorOutput[]>;

    create(data: {userId: number, specialty: string}): Promise<Doctor>;
}