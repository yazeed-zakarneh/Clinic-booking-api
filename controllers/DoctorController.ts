import type { IDoctorService } from "../services/interfaces/IDoctorService.ts";
import type {Request, Response} from "express";


export class DoctorController{

    constructor(private doctorService: IDoctorService){}

    getDoctors = async (req: Request, res: Response) => {
        const specialty: string = res.locals.validated.query.specialty;
        
        try{
            const doctors = await this.doctorService.getDoctors(specialty);
            res.status(200).json(doctors);
        } catch{
            res.status(500).json({error: "Internal server error"});
        }
    }
}