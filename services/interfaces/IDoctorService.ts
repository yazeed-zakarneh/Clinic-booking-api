import type { DoctorOutput } from "../../schemas/doctorSchema.ts";

export interface IDoctorService{
    getDoctors(specialty?:string): Promise<DoctorOutput[]>;
}