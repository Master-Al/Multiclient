import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Queue } from 'bullmq';
import { createQueue } from './queues';

@Injectable()
export class JobsService implements OnModuleInit {
  emailQueue!: Queue;
  payrollQueue!: Queue;

  constructor(private config: ConfigService) {}

  onModuleInit() {
    this.emailQueue = createQueue('email', this.config);
    this.payrollQueue = createQueue('payroll', this.config);
  }

  async enqueueEmail(payload: Record<string, any>) {
    return this.emailQueue.add('send', payload, { attempts: 3 });
  }

  async enqueuePayroll(payload: Record<string, any>) {
    return this.payrollQueue.add('run', payload, { attempts: 3 });
  }
}
