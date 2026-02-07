import { Module } from '@nestjs/common';
import { JobsModule } from '../jobs/jobs.module';
import { EmailService } from './email.service';

@Module({
  imports: [JobsModule],
  providers: [EmailService],
  exports: [EmailService]
})
export class EmailModule {}
