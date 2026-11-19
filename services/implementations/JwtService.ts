import jwt from "jsonwebtoken";
import type { ITokenService } from "../interfaces/ITokenService.ts";
import type { TokenPayload } from "../../types/TokenPayload.ts";


export class JwtService implements ITokenService{

    generate(payload: TokenPayload): string {
        return jwt.sign(
            payload,
            process.env.JWT_SECRET!,
            { expiresIn: "1h" }
        );
    }
    
    verify(token: string): TokenPayload {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET!
        );

        if(typeof decoded === "string" || typeof decoded.userId !== "number" || (decoded.role !== "PATIENT" && decoded.role !== "DOCTOR"))
            throw new Error("INVALID_TOKEN_PAYLOAD");

        return {
            userId: decoded.userId,
            role: decoded.role
        };
    }

}