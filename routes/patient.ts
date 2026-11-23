import express from "express";
import type { PatientController } from "../controllers/PatientController.ts";
import { authenticate } from "../middlewares/authenticate.ts";
import type { ITokenService } from "../services/interfaces/ITokenService.ts";

export const createPatientRoutes = (patientController: PatientController, tokenService: ITokenService) => {
    const router = express.Router();

    router.get("/", authenticate(tokenService),patientController.getPatientProfile);

    return router;
}