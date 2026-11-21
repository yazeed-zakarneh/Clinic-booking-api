import type { IAppointmentRepository } from "../../repositories/Interfaces/IAppointmentRepository.ts";
import type { IAppointmentService } from "../interfaces/IAppointmentService.ts";


export class AppointmentService implements IAppointmentService{

    constructor(private appointmentRepository: IAppointmentRepository){}

    async getFreeSlots(doctorId: number, date: string): Promise<Date[]> {

        const requestedDate = new Date(date).setHours(0,0,0,0);
        const today = new Date().setHours(0,0,0,0);

        if (requestedDate < today)
            throw new Error("CANNOT_GET_PAST_FREE_SLOTS");

        const startOfDay = new Date(`${date}T09:00:00`);
        const endOfDay = new Date(`${date}T17:00:00`);

        const appointments = await this.appointmentRepository.findBookedAppointmentsByDoctorAndDate(doctorId, startOfDay,endOfDay);
        const bookedTimes = new Set(appointments.map(a=>a.startTime.getTime()));

        const freeSlots: Date[] = [];
        const currentSlot = new Date(startOfDay);

        while(currentSlot < endOfDay)
        {
            if(bookedTimes.has(currentSlot.getTime()) == false)
                freeSlots.push(new Date(currentSlot));
            currentSlot.setMinutes(currentSlot.getTime() + 30);
        }

        return freeSlots;
    }

}