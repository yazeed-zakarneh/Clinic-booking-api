
import { PrismaClient } from "../generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const adapter = new PrismaPg(pool);
import bcrypt from "bcryptjs";

const prisma = new PrismaClient({adapter});

async function main() {
    console.log("Starting database seeding...");

    // Hash password for all users
    const passwordHash = await bcrypt.hash("Password123!", 10);

    // =====================================
    // 1. Create Patients
    // =====================================

    const patients = await Promise.all([
        prisma.user.create({
            data: {
                name: "Ahmad Ali",
                email: "ahmad@example.com",
                passwordHash,
                role: "PATIENT",
            },
        }),
        prisma.user.create({
            data: {
                name: "Sara Khaled",
                email: "sara@example.com",
                passwordHash,
                role: "PATIENT",
            },
        }),
        prisma.user.create({
            data: {
                name: "Mohammad Nasser",
                email: "mohammad@example.com",
                passwordHash,
                role: "PATIENT",
            },
        }),
    ]);

    // =====================================
    // 2. Create Doctors and Their Profiles
    // =====================================

    const doctorsData = [
        {
            name: "Dr. Omar Hassan",
            email: "doctor1@example.com",
            specialty: "Cardiology",
        },
        {
            name: "Dr. Lina Ahmad",
            email: "doctor2@example.com",
            specialty: "Dermatology",
        },
        {
            name: "Dr. Khaled Saleh",
            email: "doctor3@example.com",
            specialty: "Pediatrics",
        },
    ];

    const doctors = await Promise.all(
        doctorsData.map(async (doctorData) => {
            const user = await prisma.user.create({
                data: {
                    name: doctorData.name,
                    email: doctorData.email,
                    passwordHash,
                    role: "DOCTOR",
                },
            });

            return prisma.doctor.create({
                data: {
                    specialty: doctorData.specialty,
                    userId: user.id,
                },
            });
        })
    );

    const doctor1 = doctors[0]!;
    const doctor2 = doctors[1]!;
    const doctor3 = doctors[2]!;



    // =====================================
    // 3. Date Helpers
    // =====================================

    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);

    function previousWorkingDay(date: Date): Date {
        const result = new Date(date);

        do {
            result.setUTCDate(result.getUTCDate() - 1);
        } while ([5, 6].includes(result.getUTCDay()));

        return result;
    }

    function nextWorkingDay(date: Date): Date {
        const result = new Date(date);

        do {
            result.setUTCDate(result.getUTCDate() + 1);
        } while ([5, 6].includes(result.getUTCDay()));

        return result;
    }

    function atTime(date: Date, hour: number): Date {
        const result = new Date(date);
        result.setUTCHours(hour, 0, 0, 0);
        return result;
    }

    const yesterday = previousWorkingDay(today);
    const tomorrow = nextWorkingDay(today);
    const dayAfterTomorrow = nextWorkingDay(tomorrow);

    // =====================================
    // 4. Create Appointments
    // =====================================

    await prisma.appointment.createMany({
        data: [
            // Past appointments (3)
            {
                patientId: patients[0].id,
                doctorId: doctor1.id,
                startTime: atTime(yesterday, 9),
                status: "BOOKED",
            },
            {
                patientId: patients[1].id,
                doctorId: doctor2.id,
                startTime: atTime(yesterday, 10),
                status: "BOOKED",
            },
            {
                patientId: patients[2].id,
                doctorId: doctor3.id,
                startTime: atTime(yesterday, 11),
                status: "CANCELLED",
            },

            // Today's appointments (3)
            {
                patientId: patients[0].id,
                doctorId: doctor2.id,
                startTime: atTime(today, 9),
                status: "BOOKED",
            },
            {
                patientId: patients[1].id,
                doctorId: doctor3.id,
                startTime: atTime(today, 10),
                status: "BOOKED",
            },
            {
                patientId: patients[2].id,
                doctorId: doctor1.id,
                startTime: atTime(today, 13),
                status: "BOOKED",
            },

            // Future appointments (4)
            {
                patientId: patients[0].id,
                doctorId: doctor3.id,
                startTime: atTime(tomorrow, 9),
                status: "BOOKED",
            },
            {
                patientId: patients[1].id,
                doctorId: doctor1.id,
                startTime: atTime(tomorrow, 10),
                status: "BOOKED",
            },
            {
                patientId: patients[2].id,
                doctorId: doctor2.id,
                startTime: atTime(dayAfterTomorrow, 11),
                status: "BOOKED",
            },
            {
                patientId: patients[0].id,
                doctorId: doctor1.id,
                startTime: atTime(dayAfterTomorrow, 14),
                status: "BOOKED",
            },
        ],
    });

    console.log("Database seeded successfully!");
    console.log("Patients created:", patients.length);
    console.log("Doctors created:", doctors.length);
    console.log("Appointments created:", 10);
}

main()
    .catch((error) => {
        console.error("Seeding failed:", error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
        await pool.end();
    });
