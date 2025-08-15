import { emailQueue } from "../lib/Queues/email";

export class EmailService {
    static sendVerificationEmail(userId: number, email: string) {
        emailQueue.add("send-verification-code", {
            userId, email
        }, { attempts: 3, backoff: { type: "exponential", delay: 5000 } })
    }
}