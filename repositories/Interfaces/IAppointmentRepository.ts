import type { Appointment } from "../../generated/prisma/client.ts";

export interface IAppointmentRepository{
    findById(id: number): Promise<Appointment | null>;

    findByDoctorId(doctorId: number): Promise<Appointment[]>;

    findByDoctorAndStartTime(doctorId: number, startTime: Date): Promise<Appointment | null>;

    create(data: {patientId: number, doctorId: number, startTime: Date}): Promise<Appointment>;

    cancel(id: number): Promise<Appointment>;
}