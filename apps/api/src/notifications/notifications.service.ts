import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Notification, NotificationDocument } from './schemas/notification.schema';

@Injectable()
export class NotificationsService {
  constructor(
    @InjectModel(Notification.name) private notificationModel: Model<NotificationDocument>
  ) {}

  async create(payload: Partial<Notification>) {
    const notification = new this.notificationModel(payload);
    return notification.save();
  }

  async list(tenantId: string, userId: string) {
    return this.notificationModel.find({ tenantId, userId }).sort({ createdAt: -1 }).exec();
  }

  async markRead(id: string) {
    return this.notificationModel.findByIdAndUpdate(
      id,
      { readAt: new Date() },
      { new: true }
    );
  }
}
