import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { DEFAULT_ROLE_PERMISSIONS } from './permissions';
import { Role, RoleDocument } from './schemas/role.schema';

@Injectable()
export class RbacService {
  constructor(@InjectModel(Role.name) private roleModel: Model<RoleDocument>) {}

  async list(tenantId: string) {
    return this.roleModel.find({ tenantId }).exec();
  }

  async create(tenantId: string, name: string, permissions: string[]) {
    const role = new this.roleModel({ tenantId, name, permissions, isSystem: false });
    return role.save();
  }

  async permissionsForRoles(tenantId: string, roleIds: string[]) {
    if (!roleIds || roleIds.length === 0) {
      return [];
    }
    const roles = await this.roleModel.find({ tenantId, _id: { $in: roleIds } }).exec();
    const perms = new Set<string>();
    for (const role of roles) {
      role.permissions.forEach((perm) => perms.add(perm));
    }
    return Array.from(perms);
  }

  async seedDefaults(tenantId: string) {
    const existing = await this.roleModel.find({ tenantId }).exec();
    if (existing.length > 0) {
      return existing;
    }

    const roles = Object.entries(DEFAULT_ROLE_PERMISSIONS).map(([name, permissions]) => ({
      tenantId,
      name,
      permissions,
      isSystem: true
    }));

    return this.roleModel.insertMany(roles);
  }
}
