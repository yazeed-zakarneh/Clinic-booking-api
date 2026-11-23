import express from "express";
import { validate } from "../middlewares/validate.ts";
import { loginSchema, registerSchema } from "../schemas/authSchema.ts";
import type { AuthController } from "../controllers/AuthController.ts";

export const createAuthRoutes = (authController: AuthController) => {
    const router = express.Router();

    router.post("/register",validate(registerSchema),authController.register);
    router.post("/login", validate(loginSchema),authController.login);

    return router;
}