import type { Appointment } from "../../generated/prisma/browser.ts";
import type { IAppointmentRepository } from "../../repositories/Interfaces/IAppointmentRepository.ts";
import type { IDoctorRepository } from "../../repositories/Interfaces/IDoctorRepository.ts";
import type { IUserRepository } from "../../repositories/Interfaces/IUserRepository.ts";
import type { IAppointmentService } from "../interfaces/IAppointmentService.ts";


export class AppointmentService implements IAppointmentService{

    constructor(private appointmentRepository: IAppointmentRepository, private doctorRepository: IDoctorRepository){}

    async bookAppointment(patientId: number, doctorId: number, startTime: Date): Promise<Appointment> {
        const doctor = await this.doctorRepository.findById(doctorId);
        if(!doctor)
            throw new Error("DOCTOR_NOT_FOUND");

        const existingAppointment = await this.appointmentRepository.findByDoctorAndStartTime(doctorId, startTime);
        if(existingAppointment)
            throw new Error("APPOINTMENT_ALREADY_BOOKED");

        const appointment = this.appointmentRepository.create({patientId, doctorId, startTime});

        return appointment;
    }

    async getFreeSlots(doctorId: number, date: string): Promise<Date[]> {
        const doctor = await this.doctorRepository.findById(doctorId);
        if(!doctor)
            throw new Error("DOCTOR_NOT_FOUND");

        const requestedDate = new Date(date);
        requestedDate.setHours(0,0,0,0);
        const today = new Date();
        today.setHours(0,0,0,0);

        if (requestedDate < today)
            throw new Error("CANNOT_GET_PAST_FREE_SLOTS");

        const startOfDay = new Date(`${date}T09:00:00Z`);
        const endOfDay = new Date(`${date}T17:00:00Z`);

        const appointments = await this.appointmentRepository.findBookedAppointmentsByDoctorAndDate(doctorId, startOfDay,endOfDay);
        const bookedTimes = new Set(appointments.map(a=>a.startTime.getTime()));

        const freeSlots: Date[] = [];
        const currentSlot = new Date(startOfDay);

        while(currentSlot < endOfDay)
        {
            if(bookedTimes.has(currentSlot.getTime()) == false)
                freeSlots.push(new Date(currentSlot));
            currentSlot.setMinutes(currentSlot.getMinutes() + 30);
        }

        return freeSlots;
    }

    async getPatientAppointments(patientId: number): Promise<Appointment[]> {
        return this.appointmentRepository.findByPatientId(patientId);
    }

    async cancelAppointment(appointmentId: number, patientId: number): Promise<Appointment> {
        const appointment = await this.appointmentRepository.findById(appointmentId);
        if(!appointment || appointment.patientId != patientId)
            throw new Error("APPOINTMENT_NOT_FOUND");
        const now = new Date;
        if(appointment.startTime <= now)
            throw new Error("CANNOT_CANCEL_PAST_APPOINTMENT");
        
        return this.appointmentRepository.cancel(appointmentId);
    }

    async getDoctorAppointments(userId: number, date?: string): Promise<Appointment[]> {
        const doctor = await this.doctorRepository.findByUserId(userId);

        if(!doctor)
            throw new Error();
        const doctorId = doctor.id;
        let appointmentDate = new Date();

        if(date)
            appointmentDate = new Date(date);
        
        const startOfDay = new Date(appointmentDate);
        startOfDay.setUTCHours(9,0,0,0);
        const endOfDay = new Date(appointmentDate);
        endOfDay.setUTCHours(17,0,0,0);

        return await this.appointmentRepository.findBookedAppointmentsByDoctorAndDate(doctorId, startOfDay, endOfDay);
    }

}