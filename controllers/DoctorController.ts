import type { IAppointmentService } from "../services/interfaces/IAppointmentService.ts";
import type { IDoctorService } from "../services/interfaces/IDoctorService.ts";
import type {Request, Response} from "express";


export class DoctorController{

    constructor(private doctorService: IDoctorService, private appointmentService: IAppointmentService){}

    getDoctors = async (req: Request, res: Response) => {
        const specialty: string = res.locals.validated.query.specialty;
        
        try{
            const doctors = await this.doctorService.getDoctors(specialty);
            res.status(200).json(doctors);
        } catch{
            res.status(500).json({error: "Internal server error"});
        }
    }

    getFreeSlots = async (req: Request, res: Response) => {
        const doctorId: number = Number(res.locals.validated.params.id);
        const date: string = res.locals.validated.query.date;

        try{
            const slots = await this.appointmentService.getFreeSlots(doctorId, date);
            res.status(200).json(slots);
        }catch(error: any){
            if(error.message === "CANNOT_GET_PAST_FREE_SLOTS")
                return res.status(400).json({error: "Cannot get free slots for date in past"});
            if(error.message === "DOCTOR_NOT_FOUND")
                return res.status(404).json({error: "Doctor not found"});
            res.status(500).json({error: "Internal server error"});
        }

    }
}