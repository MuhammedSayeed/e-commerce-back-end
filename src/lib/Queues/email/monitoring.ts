import { emailWorker } from "./EmailWorker"

// Worker event monitoring
export const setupEmailWorkerMonitoring = () => {
    // Job completed successfully
    emailWorker.on("completed", (job) => {
        console.log(`✅ Job ${job.id} completed successfully`)
    })

    // Job failed
    emailWorker.on("failed", (job, err) => {
        console.log(`❌ Job ${job?.id} failed:`, err.message)
    })

    // Worker error
    emailWorker.on("error", (err) => {
        console.error("❌ Worker error:", err)
    })

    // Worker is ready
    emailWorker.on("ready", () => {
        console.log("📧 Email worker is ready")
    })

    // Worker is stalled
    emailWorker.on("stalled", (jobId) => {
        console.warn(`⚠️ Job ${jobId} stalled`)
    })

    console.log("📊 Email worker monitoring setup complete")
}

setupEmailWorkerMonitoring()