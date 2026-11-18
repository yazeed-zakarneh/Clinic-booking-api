import { z } from "zod";

export const registerSchema = z.object({
    body: z.object({
            name: z.string().min(2, "Name is too small"),
            email: z.email("Invalid email"),
            password: z.string().min(8, "Password must be at least 8 characters"),
        })
});

export const loginSchema = z.object({
    body: z.object({
        email: z.email(),
        password: z.string().min(1,"Password is required")
    })
});

export type RegisterInput = z.infer<typeof registerSchema>['body'];
export type loginInput = z.infer<typeof loginSchema>['body'];








