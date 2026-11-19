import type { IPatientService } from "../services/interfaces/IPatientService.ts";
import type { Request, Response } from "express";


export class PatientController{

    constructor(private patientService: IPatientService){}

    getPatientProfile = async (req: Request, res: Response) => {
        const id: number = Number(res.locals.validated.params.id);
        
        try{
            const patient = await this.patientService.getProfile(id);
            res.status(200).json(patient);
        }catch(error: any){
            if(error.message === "PATIENT_NOT_FOUND")
                return res.status(404).json({error: "Patient not found"});
            
            res.status(500).json({error:"Internal server error"});
        }
    }
}