import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AccountingController } from './accounting.controller';
import { AccountingService } from './accounting.service';
import { Account, AccountSchema } from './schemas/account.schema';
import { Expense, ExpenseSchema } from './schemas/expense.schema';
import { Invoice, InvoiceSchema } from './schemas/invoice.schema';
import { JournalEntry, JournalEntrySchema } from './schemas/journal-entry.schema';
import { AuditModule } from '../audit/audit.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Account.name, schema: AccountSchema },
      { name: JournalEntry.name, schema: JournalEntrySchema },
      { name: Invoice.name, schema: InvoiceSchema },
      { name: Expense.name, schema: ExpenseSchema }
    ]),
    AuditModule
  ],
  controllers: [AccountingController],
  providers: [AccountingService]
})
export class AccountingModule {}
