import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { hashPassword } from '../common/utils/password.util';
import { CreateUserDto } from './dto/create-user.dto';
import { User, UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async create(dto: CreateUserDto) {
    const passwordHash = await hashPassword(dto.password);
    const created = new this.userModel({
      email: dto.email,
      fullName: dto.fullName,
      tenantId: dto.tenantId,
      passwordHash
    });
    return created.save();
  }

  async findByEmail(email: string, tenantId?: string) {
    const query: Record<string, any> = { email: email.toLowerCase() };
    if (tenantId) {
      query.tenantId = tenantId;
    } else {
      query.tenantId = { $exists: false };
    }
    return this.userModel.findOne(query).exec();
  }

  async findById(id: string) {
    return this.userModel.findById(id).exec();
  }

  async findByVerificationToken(token: string) {
    return this.userModel.findOne({ emailVerificationToken: token }).exec();
  }

  async listByTenant(tenantId: string) {
    return this.userModel.find({ tenantId }).select('-passwordHash').exec();
  }

  async updateRoles(userId: string, roles: string[], permissions: string[]) {
    const user = await this.userModel.findById(userId).exec();
    if (!user) {
      throw new NotFoundException('User not found');
    }
    user.roles = roles;
    user.permissions = permissions;
    return user.save();
  }
}
