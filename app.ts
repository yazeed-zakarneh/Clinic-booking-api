import express from "express";
import type { Request, Response } from "express";
import dotenv from "dotenv";
import { JwtService } from "./services/implementations/JwtService.ts";
import { PrismaUserRepository } from "./repositories/prisma/PrismaUserRepository.ts";
import { PrismaDoctorRepositroy } from "./repositories/prisma/PrismaDoctorRepository.ts";
import { AppopintmentRepository } from "./repositories/prisma/PrismaAppointmentRepository.ts";
import { PasswordHasher } from "./services/implementations/PasswordHasher.ts";
import { PatientService } from "./services/implementations/PatientService.ts";
import { AuthService } from "./services/implementations/AuthService.ts";
import { DoctorService } from "./services/implementations/DoctorService.ts";
import { AppointmentService } from "./services/implementations/AppointmentService.ts";
import { AuthController } from "./controllers/AuthController.ts";
import { PatientController } from "./controllers/PatientController.ts";
import { DoctorController } from "./controllers/DoctorController.ts";
import { AppointmentController } from "./controllers/AppointmentController.ts";
import { createPatientRoutes } from "./routes/patient.ts";
import { createAuthRoutes } from "./routes/Authentication.ts";
import { createDoctorRoutes } from "./routes/Doctor.ts";
import { createAppointmentRoutes } from "./routes/Appointment.ts";
dotenv.config();

const app = express();
app.use(express.json());

const tokenService = new JwtService();
const passwordHasher = new PasswordHasher();

const userRepository = new PrismaUserRepository();
const doctorRepository = new PrismaDoctorRepositroy();
const appointmentRepository = new AppopintmentRepository();

const authService = new AuthService(userRepository, passwordHasher, tokenService);
const patientService = new PatientService(userRepository);
const doctorService = new DoctorService(doctorRepository);
const appointmentService = new AppointmentService(appointmentRepository, doctorRepository);

const authController = new AuthController(authService);
const patientController = new PatientController(patientService);
const doctorController = new DoctorController(doctorService, appointmentService);
const appointmentController = new AppointmentController(appointmentService);

app.use("/",createAuthRoutes(authController));
app.use("/patients", createPatientRoutes(patientController, tokenService));
app.use("/doctors", createDoctorRoutes(doctorController, tokenService));
app.use("/appointments", createAppointmentRoutes(appointmentController,tokenService));

app.get("/", (req: Request,res: Response)=>{
    return res.status(200).json({ message: "Welcome in our clinic!"});
});


const PORT = process.env.PORT;

app.listen(PORT, ()=>{
    console.log("Server is running...");
})
