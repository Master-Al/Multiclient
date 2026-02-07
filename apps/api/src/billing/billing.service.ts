import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { SubscriptionsService } from '../subscriptions/subscriptions.service';
import { BillingInvoice, BillingInvoiceDocument } from './schemas/billing-invoice.schema';

@Injectable()
export class BillingService {
  constructor(
    @InjectModel(BillingInvoice.name) private invoiceModel: Model<BillingInvoiceDocument>,
    private subscriptionsService: SubscriptionsService
  ) {}

  async generateInvoice(tenantId: string) {
    const subscription = await this.subscriptionsService.getSubscription(tenantId);
    if (!subscription) {
      throw new Error('Subscription not found');
    }

    const plan = await this.subscriptionsService.getPlan(subscription.planId);
    const amount = plan?.price || 0;

    const invoice = new this.invoiceModel({
      tenantId,
      subscriptionId: subscription.id,
      amount,
      currency: 'USD',
      status: 'issued',
      issuedAt: new Date()
    });

    return invoice.save();
  }

  async listInvoices(tenantId: string) {
    return this.invoiceModel.find({ tenantId }).exec();
  }
}
