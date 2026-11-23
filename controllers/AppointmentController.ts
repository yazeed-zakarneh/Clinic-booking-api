import type { Request, Response } from "express";
import type { IAppointmentService } from "../services/interfaces/IAppointmentService.ts";

export class AppointmentController{
    constructor(private appointmentService: IAppointmentService){}
    
    bookAppointment = async (req: Request, res: Response) => {
        const data = res.locals.validated.body;
        const patientId = res.locals.user.userId;

        try{
            const appointment = await this.appointmentService.bookAppointment(patientId, data.doctorId, new Date(data.startTime));
            res.status(201).json(appointment);
        }catch(error: any){
            if(error.message === "DOCTOR_NOT_FOUND")
                return res.status(404).json({error: "Doctor not found"});
            if(error.message === "APPOINTMENT_ALREADY_BOOKED")
                return res.status(409).json({error: "Appointment slot already booked"});

            res.status(500).json({error: "Internal server error"});
        }
    }

    getPatientAppointments = async (req: Request, res: Response) => {
        const patientId = res.locals.user.userId;
        
        try{
            const appointments = await this.appointmentService.getPatientAppointments(patientId);
            res.status(200).json(appointments);
        }catch{
            res.status(500).json({error: "Internal server error"});
        }
    }
    
    cancelAppointment = async (req: Request, res: Response) => {
        const patientId = res.locals.user.userId;
        const appointmentId = res.locals.validated.params.id;

        try{
            const appointment = await this.appointmentService.cancelAppointment(appointmentId,patientId);
            res.status(200).json(appointment);
        }catch(error: any){
            if(error.message === "APPOINTMENT_NOT_FOUND")
                return res.status(404).json({error: "Appointment not found"});
            if(error.message === "CANNOT_CANCEL_PAST_APPOINTMENT")
                return res.status(409).json({error: "Cannot cancel past appointment"});
            res.status(500).json({error: "Internal server error"});
        }
    }

    getDoctorAppointments = async (req: Request, res: Response) => {
        const doctorId = res.locals.user.userId;
        const date = res.locals.validated.query.date;

        try{
            const appointments = await  this.appointmentService.getDoctorAppointments(doctorId, date);
            res.status(200).json(appointments);
        }catch{
            res.status(500).json({error: "Internal server error"});
        }
    }
}