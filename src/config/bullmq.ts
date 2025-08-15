const redisConnection = {
    host: process.env.REDIS_HOST || "localhost",
    port: Number.parseInt(process.env.REDIS_PORT || "6379"),
    password: process.env.REDIS_PASSWORD,
}

export const queueOptions = {
    connection: redisConnection,
    defaultJobOptions: {
        removeOnComplete: 100,
        removeOnFail: 50,
    }
}

export const workerOptions = {
    connection: redisConnection,
    concurrency: 5,
}