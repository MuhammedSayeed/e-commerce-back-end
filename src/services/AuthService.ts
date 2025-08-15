import { prisma } from "../config/prisma";
import { IUser } from "../interfaces/user";
import { AppError } from "../utils/AppError";
import { PasswordService } from "./PasswordService";

interface IRegiserData {
    name: string,
    email: string,
    phone: string,
    password: string,
}


export class AuthService {
    static async RegisterUser(registerData: IRegiserData) {
        const { name, email, phone, password } = registerData;

        return await prisma.$transaction(async (tx) => {
            // check if email is already used
            const isEmailUsed = await tx.user.findUnique({
                where: { email },
                select: { id: true }
            });
            if (isEmailUsed) throw new AppError("Email already used", 400);
            // hash password
            const hashedPassword = await PasswordService.hashPassword(password);
            // create user
            return await tx.user.create({
                data: { name, email, phone, password: hashedPassword },
                select: {
                    id: true,
                    name: true,
                    email: true,
                    phone: true,
                }
            })

        })
    }
    static async LoginUser(email: string, password: string) {

        const user = await prisma.user.findUnique({
            where: { email },
            select: {
                id: true,
                email: true,
                name: true,
                phone: true,
                password: true,
            }
        })
        if (!user) throw new AppError("Invalid email or password", 400);

        const isPasswordValid = await PasswordService.comparePassword(password, user.password);
        if (!isPasswordValid) throw new AppError("Invalid email or password", 400);

        return user;
    }
    static createUserResponse(user: IUser) {
        return {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone
        }
    }
}