import {z} from  "zod";

export const idSchema = z.object({
    params: z.object({
        id: z.coerce.number().int().positive("Invalid id")
    })
});

export const doctorFilterSchema = z.object({
    query: z.object({
        specialty: z.string().trim().min(1).optional()
    })
});

export const doctorFreeSlotsSchema = z.object({
    params: z.object({
        id: z.coerce.number().int().positive("Invalid id")
    }),
    query: z.object({
        date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format")
        .refine((val) => {
        const parsed = new Date(`${val}T00:00:00.000Z`);
        return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(val);}, "Invalid calendar date")
    })
})

export type DoctorOutput = {
    id: number,
    name: string,
    specialty: string
}
