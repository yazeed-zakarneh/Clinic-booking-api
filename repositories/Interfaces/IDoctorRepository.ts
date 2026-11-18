import type {Doctor} from "../../generated/prisma/client.js"

export interface IDoctorRepository{

    findById(id: number): Promise<Doctor | null>;

    findAll(): Promise<Doctor[]>;

    create(data: {userId: number, specialty: string}): Promise<Doctor>;
}