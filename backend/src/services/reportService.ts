import { Op, fn, col, QueryTypes } from 'sequelize';
import { sequelize } from '../config/database.js';
import { Payment, Expense, Member, Attendance, Subscription } from '../models/index.js';
import { refreshSubscriptionStatuses } from '../utils/subscriptionExpiry.js';

export class ReportService {
  static async getFinanceReport(from: string, to: string) {
    const revenueRows = (await Payment.findAll({
      attributes: [[fn('COALESCE', fn('SUM', col('amount')), 0), 'total']],
      where: { paymentDate: { [Op.between]: [from, to] } },
      raw: true,
    })) as unknown as { total: string }[];

    const expenseRows = (await Expense.findAll({
      attributes: [[fn('COALESCE', fn('SUM', col('amount')), 0), 'total']],
      where: { expenseDate: { [Op.between]: [from, to] } },
      raw: true,
    })) as unknown as { total: string }[];

    const revenue = Number(revenueRows[0]?.total ?? 0);
    const expenses = Number(expenseRows[0]?.total ?? 0);
    const profit = revenue - expenses;

    const byMethod = await Payment.findAll({
      attributes: ['method', [fn('SUM', col('amount')), 'total']],
      where: { paymentDate: { [Op.between]: [from, to] } },
      group: ['method'],
      raw: true,
    });

    return {
      range: { from, to },
      revenue,
      expenses,
      profit,
      byMethod,
    };
  }

  static async getMemberStats() {
    const total = await Member.count();
    const active = await Member.count({ where: { status: 'ACTIVE' } });
    const thirtyAgo = new Date();
    thirtyAgo.setDate(thirtyAgo.getDate() - 30);
    
    const newRegs = await Member.count({
      where: { createdAt: { [Op.gte]: thirtyAgo } },
    });

    await refreshSubscriptionStatuses();
    const activeSubs = await Subscription.count({ where: { status: 'ACTIVE' } });
    const expiredSubs = await Subscription.count({ where: { status: 'EXPIRED' } });

    return {
      totalMembers: total,
      activeMembers: active,
      newLast30Days: newRegs,
      activeSubscriptions: activeSubs,
      expiredSubscriptions: expiredSubs,
    };
  }

  static async getAttendanceReport(from: string, to: string) {
    const daily = await sequelize.query<{ d: string; visits: number }>(
      `
      SELECT DATE(checkInTime) AS d, COUNT(*) AS visits
      FROM attendances
      WHERE DATE(checkInTime) BETWEEN :from AND :to
      GROUP BY DATE(checkInTime)
      ORDER BY d ASC
    `,
      { replacements: { from, to }, type: QueryTypes.SELECT }
    );

    const totalVisits = daily.reduce((s, r) => s + Number(r.visits), 0);
    const uniqueMembers = await sequelize.query<{ c: number }>(
      `
      SELECT COUNT(DISTINCT memberId) AS c
      FROM attendances
      WHERE DATE(checkInTime) BETWEEN :from AND :to
    `,
      { replacements: { from, to }, type: QueryTypes.SELECT }
    );

    const avgPerDay = daily.length ? totalVisits / daily.length : 0;

    return {
      range: { from, to },
      totalCheckIns: totalVisits,
      uniqueMembers: Number(uniqueMembers[0]?.c ?? 0),
      avgCheckInsPerDay: Math.round(avgPerDay * 100) / 100,
      daily,
    };
  }
}
