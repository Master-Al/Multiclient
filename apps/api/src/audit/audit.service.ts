import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AuditLog, AuditLogDocument } from './schemas/audit-log.schema';

@Injectable()
export class AuditService {
  constructor(@InjectModel(AuditLog.name) private auditModel: Model<AuditLogDocument>) {}

  async log(payload: Partial<AuditLog>) {
    const entry = new this.auditModel(payload);
    return entry.save();
  }

  async list(tenantId: string) {
    return this.auditModel.find({ tenantId }).sort({ createdAt: -1 }).exec();
  }
}
