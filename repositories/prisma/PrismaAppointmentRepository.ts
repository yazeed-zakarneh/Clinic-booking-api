import type { Appointment } from "../../generated/prisma/client.ts";
import {db} from "../../prisma/db.ts";
import type { IAppointmentRepository } from "../Interfaces/IAppointmentRepository.ts";

export class AppopintmentRepository implements IAppointmentRepository{

    async findById(id: number): Promise<Appointment | null> {
        return db.appointment.findUnique({where:{id}});
    }

    async findByDoctorId(doctorId: number): Promise<Appointment[]> {
        return db.appointment.findMany({where: {doctorId: doctorId}});
    }

    async findByDoctorAndStartTime(doctorId: number, startTime: Date): Promise<Appointment | null> {
        return db.appointment.findFirst({
            where:{
                doctorId: doctorId,
                startTime: startTime,
                status: "BOOKED",
            }
        });
    }

    async findBookedAppointmentsByDoctorAndDate(doctorId: number, startOfDay: Date, endOfDay: Date): Promise<Appointment[]> {
        return db.appointment.findMany({
            where: {
                doctorId,
                startTime: {
                    gte: startOfDay,
                    lt: endOfDay
                },
                status: "BOOKED",
            }
        })
    }

    async findByPatientId(patientId: number): Promise<Appointment[]> {
        return db.appointment.findMany({where: {patientId}});
    }

    async create(data: { patientId: number; doctorId: number; startTime: Date; }): Promise<Appointment> {
        return db.appointment.create({data});
    }

    async cancel(id: number): Promise<Appointment> {
        return db.appointment.update({
            where:{id},
            data: {status:"CANCELLED"}
        });
    }

}