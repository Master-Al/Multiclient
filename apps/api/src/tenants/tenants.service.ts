import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { RbacService } from '../rbac/rbac.service';
import { Tenant, TenantDocument } from './schemas/tenant.schema';

@Injectable()
export class TenantsService {
  constructor(
    @InjectModel(Tenant.name) private tenantModel: Model<TenantDocument>,
    private rbacService: RbacService
  ) {}

  async create(payload: Partial<Tenant>) {
    const slug = payload.slug?.toLowerCase().replace(/[^a-z0-9-]/g, '');
    const tenant = new this.tenantModel({ ...payload, slug });
    const saved = await tenant.save();
    await this.rbacService.seedDefaults(saved.id);
    return saved;
  }

  async list() {
    return this.tenantModel.find().exec();
  }

  async findBySlug(slug: string) {
    return this.tenantModel.findOne({ slug }).exec();
  }

  async findById(id: string) {
    const tenant = await this.tenantModel.findById(id).exec();
    if (!tenant) {
      throw new NotFoundException('Tenant not found');
    }
    return tenant;
  }
}
