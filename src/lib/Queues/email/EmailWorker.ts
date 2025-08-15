import { Worker } from "bullmq"
import { handleVerifyEmail } from "./handlers"
import { redisConnection } from "./EmailQueue";

// Email worker
export const emailWorker = new Worker("email-queue", async (job) => {
    try {
        switch (job.name) {
            case "send-verification-code": {
                await handleVerifyEmail(job.data);
                break;
            }
            case "forgot-password": {
                break;
            }
            default:
                throw new Error(`Unknown job type: ${job.name}`)
        }
    } catch (error) {
        console.error(`❌ Error in job '${job.name}':`, error);
        throw error;
    }
}, {
    connection: redisConnection,
    concurrency: 5,
})

// Graceful shutdown for worker
process.on("SIGINT", async () => {
    console.log("🛑 Shutting down email worker...")
    await emailWorker.close()
    process.exit(0)
})