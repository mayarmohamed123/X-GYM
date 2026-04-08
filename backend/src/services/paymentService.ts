import { Payment, Member, Subscription } from '../models/index.js';

export class PaymentService {
  static async createPayment(data: any) {
    const member = await Member.findByPk(data.memberId);
    if (!member) {
      throw new Error('Member not found');
    }
    if (data.subscriptionId) {
      const sub = await Subscription.findByPk(data.subscriptionId);
      if (!sub || sub.memberId !== data.memberId) {
        throw new Error('Subscription does not belong to member');
      }
    }
    const payment = await Payment.create({
      memberId: data.memberId,
      subscriptionId: data.subscriptionId ?? null,
      amount: String(data.amount),
      paymentDate: data.paymentDate,
      method: data.method,
    });

    return await this.getPaymentById(payment.id);
  }

  static async getPaymentById(id: number) {
    return await Payment.findByPk(id, {
      include: [
        { model: Member, attributes: ['id', 'fullName', 'phone'] },
        { model: Subscription, required: false },
      ],
    });
  }

  static async listPayments(memberId?: number) {
    const where = memberId ? { memberId } : {};
    return await Payment.findAll({
      where,
      include: [
        { model: Member, attributes: ['id', 'fullName', 'phone'] },
        { model: Subscription, required: false },
      ],
      order: [['paymentDate', 'DESC'], ['id', 'DESC']],
      limit: 200,
    });
  }

  static async deletePayment(id: number) {
    const payment = await Payment.findByPk(id);
    if (!payment) {
      throw new Error('Payment not found');
    }
    return await payment.destroy();
  }
}
