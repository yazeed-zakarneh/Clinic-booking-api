
export interface ITokenService{
    generate(payload: {userId: number; role: "PATIENT" | "DOCTOR";}): string;
}