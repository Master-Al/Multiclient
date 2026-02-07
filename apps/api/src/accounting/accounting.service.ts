import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Account, AccountDocument } from './schemas/account.schema';
import { Expense, ExpenseDocument } from './schemas/expense.schema';
import { Invoice, InvoiceDocument } from './schemas/invoice.schema';
import { JournalEntry, JournalEntryDocument } from './schemas/journal-entry.schema';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class AccountingService {
  constructor(
    @InjectModel(Account.name) private accountModel: Model<AccountDocument>,
    @InjectModel(JournalEntry.name) private journalModel: Model<JournalEntryDocument>,
    @InjectModel(Invoice.name) private invoiceModel: Model<InvoiceDocument>,
    @InjectModel(Expense.name) private expenseModel: Model<ExpenseDocument>,
    private auditService: AuditService
  ) {}

  listAccounts(tenantId: string) {
    return this.accountModel.find({ tenantId }).exec();
  }

  createAccount(tenantId: string, payload: Partial<Account>) {
    return this.accountModel.create({ ...payload, tenantId });
  }

  listJournal(tenantId: string) {
    return this.journalModel.find({ tenantId }).exec();
  }

  createJournal(tenantId: string, payload: Partial<JournalEntry>) {
    return this.journalModel.create({ ...payload, tenantId });
  }

  listInvoices(tenantId: string) {
    return this.invoiceModel.find({ tenantId }).exec();
  }

  createInvoice(tenantId: string, payload: Partial<Invoice>) {
    return this.invoiceModel.create({ ...payload, tenantId }).then((invoice) => {
      this.auditService.log({
        tenantId,
        action: 'invoice.create',
        entity: 'Invoice',
        entityId: invoice.id
      });
      return invoice;
    });
  }

  listExpenses(tenantId: string) {
    return this.expenseModel.find({ tenantId }).exec();
  }

  createExpense(tenantId: string, payload: Partial<Expense>) {
    return this.expenseModel.create({ ...payload, tenantId });
  }
}
