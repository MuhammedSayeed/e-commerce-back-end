import { sendVerifyEmail } from "../../../config/email";
import { prisma } from "../../../config/prisma";
import { IVerifyEmailJobData } from "../../../interfaces/emailQeueu";
import { generateCode } from "../../../utils/code";


export async function handleVerifyEmail(data: IVerifyEmailJobData) {
    try {
        const { userId, email } = data

        const code = generateCode();

        await prisma.verificationCode.create({
            data: {
                userId,
                code
            }
        })

        await sendVerifyEmail(email, code);
        console.log(`✅ Verification email sent successfully to ${email}`)

    } catch (error) {
        console.log(`❌ Failed to send verification email to ${data.email}`)
    }
}