import type { Appointment } from "../../generated/prisma/client.ts";

export interface IAppointmentRepository{
    findById(id: number): Promise<Appointment | null>;

    findByDoctorId(doctorId: number): Promise<Appointment[]>;

    findByDoctorAndStartTime(doctorId: number, startTime: Date): Promise<Appointment | null>;

    findBookedAppointmentsByDoctorAndDate(doctorId: number, startOfDay: Date, endOfDay: Date): Promise<Appointment[]>;

    findByPatientId(patientId: number): Promise<Appointment[]>;

    create(data: {patientId: number, doctorId: number, startTime: Date}): Promise<Appointment>;

    cancel(id: number): Promise<Appointment>;
}