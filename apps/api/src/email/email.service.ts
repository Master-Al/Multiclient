import { Injectable } from '@nestjs/common';
import { JobsService } from '../jobs/jobs.service';
import { templates } from './templates';

@Injectable()
export class EmailService {
  constructor(private jobsService: JobsService) {}

  async sendTemplate(to: string, subject: string, html: string) {
    return this.jobsService.enqueueEmail({ to, subject, html });
  }

  async sendWelcome(to: string, name: string) {
    return this.sendTemplate(to, 'Welcome to the platform', templates.welcome(name));
  }

  async sendSubscriptionActivated(to: string, plan: string) {
    return this.sendTemplate(
      to,
      'Subscription activated',
      templates.subscriptionActivated(plan)
    );
  }

  async sendPayrollGenerated(to: string, period: string) {
    return this.sendTemplate(to, 'Payroll generated', templates.payrollGenerated(period));
  }

  async sendBookingConfirmation(to: string, name: string) {
    return this.sendTemplate(to, 'Booking confirmed', templates.bookingConfirmation(name));
  }

  async sendInvoiceIssued(to: string, invoiceId: string) {
    return this.sendTemplate(to, 'Invoice issued', templates.invoiceIssued(invoiceId));
  }

  async sendPasswordReset(to: string, token: string) {
    return this.sendTemplate(to, 'Reset your password', templates.passwordReset(token));
  }

  async sendSystemAlert(to: string, message: string) {
    return this.sendTemplate(to, 'System alert', templates.systemAlert(message));
  }
}
