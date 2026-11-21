export interface IAppointmentService {
    getFreeSlots(doctorId: number, date: string): Promise<Date[]>;
}