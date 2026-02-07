import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SubscriptionsModule } from '../subscriptions/subscriptions.module';
import { BillingController } from './billing.controller';
import { BillingService } from './billing.service';
import { BillingInvoice, BillingInvoiceSchema } from './schemas/billing-invoice.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: BillingInvoice.name, schema: BillingInvoiceSchema }]),
    SubscriptionsModule
  ],
  controllers: [BillingController],
  providers: [BillingService]
})
export class BillingModule {}
