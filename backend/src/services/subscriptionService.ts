import { Subscription, Member } from '../models/index.js';
import { refreshSubscriptionStatuses } from '../utils/subscriptionExpiry.js';

export class SubscriptionService {
  static async createSubscription(data: any) {
    const member = await Member.findByPk(data.memberId);
    if (!member) {
      throw new Error('Member not found');
    }
    if (data.endDate < data.startDate) {
      throw new Error('endDate must be on or after startDate');
    }

    const today = new Date().toISOString().slice(0, 10);
    let status = data.status ?? 'ACTIVE';
    if (data.endDate < today) status = 'EXPIRED';

    return await Subscription.create({
      memberId: data.memberId,
      planName: data.planName,
      startDate: data.startDate,
      endDate: data.endDate,
      price: String(data.price),
      status,
    });
  }

  static async listSubscriptions(filters: { memberId?: number; status?: string }) {
    await refreshSubscriptionStatuses();
    const where: any = {};
    if (filters.memberId) where.memberId = filters.memberId;
    if (filters.status) where.status = filters.status;

    return await Subscription.findAll({
      where,
      include: [{ model: Member, attributes: ['id', 'fullName', 'phone'] }],
      order: [['endDate', 'DESC']],
    });
  }

  static async updateSubscription(id: number, data: any) {
    const sub = await Subscription.findByPk(id);
    if (!sub) {
      throw new Error('Subscription not found');
    }

    const startDate = data.startDate ?? sub.startDate;
    const endDate = data.endDate ?? sub.endDate;
    if (endDate < startDate) {
      throw new Error('endDate must be on or after startDate');
    }

    const today = new Date().toISOString().slice(0, 10);
    let status = data.status ?? sub.status;
    if (endDate < today) status = 'EXPIRED';
    else if (status === 'EXPIRED' && endDate >= today) status = 'ACTIVE';

    return await sub.update({
      ...data,
      status,
    });
  }

  static async deleteSubscription(id: number) {
    const sub = await Subscription.findByPk(id);
    if (!sub) {
      throw new Error('Subscription not found');
    }
    return await sub.destroy();
  }
}
