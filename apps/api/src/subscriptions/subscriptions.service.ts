import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Plan, PlanDocument } from './schemas/plan.schema';
import { Subscription, SubscriptionDocument } from './schemas/subscription.schema';

@Injectable()
export class SubscriptionsService {
  constructor(
    @InjectModel(Plan.name) private planModel: Model<PlanDocument>,
    @InjectModel(Subscription.name) private subscriptionModel: Model<SubscriptionDocument>
  ) {}

  async listPlans() {
    return this.planModel.find().exec();
  }

  async getPlan(planId: string) {
    return this.planModel.findById(planId).exec();
  }

  async createPlan(payload: Partial<Plan>) {
    const plan = new this.planModel(payload);
    return plan.save();
  }

  async assignPlan(tenantId: string, planId: string) {
    const plan = await this.planModel.findById(planId).exec();
    if (!plan) {
      throw new Error('Plan not found');
    }
    const durationMs = plan.interval === 'yearly' ? 365 : 30;
    const expiresAt = new Date(Date.now() + durationMs * 24 * 60 * 60 * 1000);
    const subscription = await this.subscriptionModel.findOne({ tenantId }).exec();
    if (subscription) {
      subscription.planId = planId;
      subscription.modules = plan.modules;
      subscription.status = 'active';
      subscription.startedAt = new Date();
      subscription.expiresAt = expiresAt;
      return subscription.save();
    }

    const created = new this.subscriptionModel({
      tenantId,
      planId,
      modules: plan.modules,
      status: 'active',
      startedAt: new Date(),
      expiresAt
    });
    return created.save();
  }

  async getSubscription(tenantId: string) {
    return this.subscriptionModel.findOne({ tenantId }).exec();
  }

  async hasModules(tenantId: string, required: string[]) {
    const subscription = await this.subscriptionModel.findOne({ tenantId }).exec();
    if (!subscription) {
      return false;
    }
    if (subscription.status !== 'active') {
      return false;
    }
    if (subscription.expiresAt && subscription.expiresAt < new Date()) {
      return false;
    }
    return required.every((m) => subscription.modules.includes(m));
  }
}
