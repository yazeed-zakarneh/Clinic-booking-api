import express from "express";
import type { DoctorController } from "../controllers/DoctorController.ts";
import { validate } from "../middlewares/validate.ts";
import { doctorFilterSchema, doctorFreeSlotsSchema } from "../schemas/doctorSchema.ts";
import type { ITokenService } from "../services/interfaces/ITokenService.ts";
import { authenticate } from "../middlewares/authenticate.ts";

export const createDoctorRoutes = (doctorController: DoctorController, tokenService: ITokenService) => {
    const router = express.Router();

    router.get("/",authenticate(tokenService), validate(doctorFilterSchema),doctorController.getDoctors);
    router.get("/:id/free-slots", authenticate(tokenService), validate(doctorFreeSlotsSchema), doctorController.getFreeSlots);

    return router;
}