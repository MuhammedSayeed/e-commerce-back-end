import nodemailer from 'nodemailer'
import { VerifyEmailHtml } from '../html/verify-email-html'


const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
    }
})



const sendVerifyEmail = async (email: string, code: string) => {
    try {
        await transporter.sendMail({
            from: '"Machérie"',
            to: email,
            subject: "Verify your email",
            html: VerifyEmailHtml(code)
        })
    } catch (error) {
        throw error
    }
}

export { sendVerifyEmail }