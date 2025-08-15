import jwt from "jsonwebtoken"
import { StringValue } from "ms";

type ExpirationTime = number | StringValue | undefined;


export class TokenService {
    static generateAccessToken(payload: Record<string, any>, time: ExpirationTime = "7d") {
        return jwt.sign(payload, process.env.JWT_SECRET as string, { expiresIn: time })
    }
}