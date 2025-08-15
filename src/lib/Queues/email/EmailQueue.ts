
import { Queue } from "bullmq"

// Redis connection options
export const redisConnection = {
    host: process.env.REDIS_HOST || "localhost",
    port: Number.parseInt(process.env.REDIS_PORT || "6379"),
    password: process.env.REDIS_PASSWORD,
}

// Email queue
export const emailQueue = new Queue("email-queue", {
    connection: redisConnection,
    defaultJobOptions: {
        removeOnComplete: 100, // Keep last 100 completed jobs
        removeOnFail: 50, // Keep last 50 failed jobs
    }
})

// Graceful shutdown for queue
process.on("SIGINT", async () => {
    console.log("🛑 Shutting down email queue...")
    await emailQueue.close()
})