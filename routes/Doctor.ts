import express from "express";
import type { DoctorController } from "../controllers/DoctorController.ts";
import { validate } from "../middlewares/validate.ts";
import { doctorFilterSchema, doctorFreeSlotsSchema } from "../schemas/doctorSchema.ts";

export const createDoctorRoutes = (doctorController: DoctorController) => {
    const router = express.Router();

    router.get("/", validate(doctorFilterSchema),doctorController.getDoctors);
    router.get("/:id/free-slots/", validate(doctorFreeSlotsSchema), doctorController.getFreeSlots);

    return router;
}