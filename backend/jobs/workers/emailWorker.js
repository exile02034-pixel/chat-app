import { Worker } from "bullmq";
import redisClient from "../../src/config/redisConfig.js";
import { sendEmail } from "../../src/service/emailService.js";
import dotenv from "dotenv";
dotenv.config();
const emailWorker = new Worker(
  "emailQueue",
  async (job) => {
    const { to, subject, text, html } = job.data;

    await sendEmail({ to, subject, text, html });
  },
  { connection: redisClient }
);

emailWorker.on("completed", (job) => {
  console.log(`Email job completed: ${job.id}`);
});

emailWorker.on("failed", (job, err) => {
  console.error(`Email job failed: ${job.id}`, err);
});
