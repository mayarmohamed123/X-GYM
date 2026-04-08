import { Op } from 'sequelize';
import { Member, Subscription, Attendance, Payment } from '../models/index.js';
import { refreshSubscriptionStatuses } from '../utils/subscriptionExpiry.js';

export class MemberService {
  static async createMember(data: any) {
    const dup = await Member.findOne({ where: { phone: data.phone } });
    if (dup) {
      throw new Error('Phone already registered');
    }
    return await Member.create(data);
  }

  static async listMembers(search: string = '', page: number = 1, pageSize: number = 20) {
    const offset = (page - 1) * pageSize;
    const where: any = search
      ? {
          [Op.or]: [
            { fullName: { [Op.like]: `%${search}%` } },
            { phone: { [Op.like]: `%${search}%` } },
            { email: { [Op.like]: `%${search}%` } },
          ],
        }
      : {};

    const { rows, count } = await Member.findAndCountAll({
      where,
      limit: pageSize,
      offset,
      order: [['createdAt', 'DESC']],
      distinct: true,
    });

    return {
      members: rows,
      total: count,
      page,
      pageSize,
    };
  }

  static async getMemberById(id: number) {
    await refreshSubscriptionStatuses();
    const member = await Member.findByPk(id, {
      include: [
        { model: Subscription, separate: true, order: [['endDate', 'DESC']] },
        {
          model: Attendance,
          separate: true,
          limit: 50,
          order: [['checkInTime', 'DESC']],
        },
        {
          model: Payment,
          separate: true,
          limit: 30,
          order: [['paymentDate', 'DESC']],
        },
      ],
    });
    return member;
  }

  static async updateMember(id: number, data: any) {
    const member = await Member.findByPk(id);
    if (!member) {
      throw new Error('Member not found');
    }

    if (data.phone && data.phone !== member.phone) {
      const dup = await Member.findOne({ where: { phone: data.phone } });
      if (dup) {
        throw new Error('Phone already in use');
      }
    }

    return await member.update(data);
  }

  static async deleteMember(id: number) {
    const member = await Member.findByPk(id);
    if (!member) {
      throw new Error('Member not found');
    }
    return await member.destroy();
  }
}
