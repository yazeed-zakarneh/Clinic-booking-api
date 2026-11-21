import {z} from "zod";

export const createAppointmentSchema = z.object({
    body: z.object({
        doctorId: z.number().int().positive("Invalid doctor ID"),
        startTime: z.coerce.date()
            .refine((date) => date > new Date(), {message: "Appointment start time must be in the future"}),
    })
});

export const bookAppointmentSchema = z.object({
    body: z.object({
        doctorId: z.coerce.number().int().positive("Invalid id"),
        startTime: z.coerce.date()
            .refine((date)=>  date > new Date(), { message: "Cannot book an appointment in the past"})
            .refine((date) => date.getUTCSeconds() === 0 && date.getUTCMilliseconds() === 0 && date.getUTCMinutes() % 30 === 0,
            { message: "Start time must align with a 30-minute slot"})
            .refine((date) => (date.getUTCHours() >= 9) && (date.getUTCHours() < 16),
            { message: "Appointment must be within working hours" })
            .refine((date) => date.getUTCDay() >= 0 && date.getUTCDay() <= 4,
            { message: "Appointments are only available Sunday through Thursday" }
)
    })
});

export const doctorAppointmentsSchema = z.object({
    query: z.object({
        date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format")
            .refine((val) => { const parsed = new Date(`${val}T00:00:00.000Z`);
            return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(val);
            }, "Invalid calendar date")
            .default(() => new Date().toISOString().slice(0,10)),
    })
})
