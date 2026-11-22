import type { Appointment } from "../../generated/prisma/browser.ts";

export interface IAppointmentService {
    getFreeSlots(doctorId: number, date: string): Promise<Date[]>;
    bookAppointment(patientId: number, doctorId: number, startTime: Date): Promise<Appointment>;
    getPatientAppointments(patientId: number): Promise<Appointment[]>;
    cancelAppointment(appointmentId: number, patientId: number): Promise<Appointment>;
    getDoctorAppointments(doctorId: number, date?: string): Promise<Appointment[]>;
}