import type { IUserRepository } from "../../repositories/Interfaces/IUserRepository.ts";
import type { IPatientService } from "../interfaces/IPatientService.ts";


export class PatientService implements IPatientService{

    constructor(private userRepository: IUserRepository){}

    async getProfile(patientId: number): Promise<{ id: number; name: string; email: string; }> {
        const user = await this.userRepository.findById(patientId);

        if(!user)
            throw new Error("PATIENT_NOT_FOUND")

        return {
            id: user.id,
            name: user.name,
            email: user.email
        }
    }

    

}