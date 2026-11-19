
export interface IPatientService{
    getProfile(patientId: number): Promise<{id: number; name: string; email: string;}>;
}