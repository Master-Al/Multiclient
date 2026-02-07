import { QueueEvents, Worker } from 'bullmq';
import nodemailer from 'nodemailer';

const redisHost = process.env.REDIS_HOST || 'localhost';
const redisPort = parseInt(process.env.REDIS_PORT || '6379', 10);

const emailWorker = new Worker(
  'email',
  async (job) => {
    const { to, subject, html } = job.data;
    if (!process.env.SMTP_HOST) {
      // eslint-disable-next-line no-console
      console.log('[email worker] SMTP not configured. Skipping send.', { to, subject });
      return;
    }

    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587', 10),
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });

    await transport.sendMail({
      from: process.env.EMAIL_FROM || 'noreply@system.local',
      to,
      subject,
      html
    });
  },
  { connection: { host: redisHost, port: redisPort } }
);

const payrollWorker = new Worker(
  'payroll',
  async (job) => {
    // placeholder: payroll computation
    // eslint-disable-next-line no-console
    console.log('[payroll worker] processing payroll', job.data);
  },
  { connection: { host: redisHost, port: redisPort } }
);

new QueueEvents('email', { connection: { host: redisHost, port: redisPort } }).on(
  'completed',
  ({ jobId }) => console.log('[email worker] completed', jobId)
);

new QueueEvents('payroll', { connection: { host: redisHost, port: redisPort } }).on(
  'completed',
  ({ jobId }) => console.log('[payroll worker] completed', jobId)
);

emailWorker.on('failed', (job, err) => {
  console.error('[email worker] failed', job?.id, err);
});

payrollWorker.on('failed', (job, err) => {
  console.error('[payroll worker] failed', job?.id, err);
});
