import express from "express";
import { AppointmentController } from "../controllers/AppointmentController.ts";
import { authenticate } from "../middlewares/authenticate.ts";
import type { ITokenService } from "../services/interfaces/ITokenService.ts";
import { bookAppointmentSchema, doctorAppointmentsSchema } from "../schemas/appointmentSchema.ts";
import { validate } from "../middlewares/validate.ts";
import { idSchema } from "../schemas/doctorSchema.ts";


export const createAppointmentRoutes = (appointmentController: AppointmentController, tokenService: ITokenService) => {
    const router = express.Router();

    router.post("/",authenticate(tokenService),validate(bookAppointmentSchema),appointmentController.bookAppointment);
    router.get("/patient",authenticate(tokenService),appointmentController.getPatientAppointments);
    router.patch("/:id/cancel",authenticate(tokenService),validate(idSchema),appointmentController.cancelAppointment);
    router.get("/doctor", authenticate(tokenService),validate(doctorAppointmentsSchema),validate(idSchema),appointmentController.getDoctorAppointments);
    
    return router;
}