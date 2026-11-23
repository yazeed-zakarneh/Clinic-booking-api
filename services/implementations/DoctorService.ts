import type { IDoctorRepository } from "../../repositories/Interfaces/IDoctorRepository.ts";
import type { DoctorOutput } from "../../schemas/doctorSchema.ts";
import type { IDoctorService } from "../interfaces/IDoctorService.ts";

export class DoctorService implements IDoctorService{
    constructor(private doctorRepository: IDoctorRepository){}

    async getDoctors(specialty?: string): Promise<DoctorOutput[]> {
        const doctors = await this.doctorRepository.findAll(specialty);

        const formattedDoctors = doctors.map(doctor =>({
            id: doctor.id,
            name: doctor.user.name,
            specialty: doctor.specialty
        }));
        
        return formattedDoctors;
    }
}