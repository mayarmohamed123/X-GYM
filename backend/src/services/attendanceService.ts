import { Op } from 'sequelize';
import { Attendance, Member } from '../models/index.js';

export class AttendanceService {
  /**
   * Check if a member can check in today.
   * A member can only check in once per day.
   */
  static async canCheckIn(memberId: number): Promise<boolean> {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const todayEnd = new Date();
    todayEnd.setHours(23, 59, 59, 999);

    const checkIn = await Attendance.findOne({
      where: {
        memberId,
        checkInTime: {
          [Op.between]: [todayStart, todayEnd],
        },
      },
    });

    return !checkIn;
  }

  /**
   * Create a new attendance record (check-in).
   */
  static async createAttendance(memberId: number) {
    const canIn = await this.canCheckIn(memberId);
    if (!canIn) {
      throw new Error('Member has already checked in today');
    }

    const attendance = await Attendance.create({
      memberId,
      checkInTime: new Date(),
    });

    return await Attendance.findByPk(attendance.id, {
      include: [{ model: Member, attributes: ['id', 'fullName', 'phone'] }],
    });
  }

  /**
   * Get attendance dashboard stats.
   * Since checkout is removed, we only show total check-ins today and recent check-ins.
   */
  static async getDashboardStats() {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const checkInsToday = await Attendance.count({
      where: {
        checkInTime: {
          [Op.gte]: todayStart,
        },
      },
    });

    const recentCheckIns = await Attendance.findAll({
      limit: 10,
      order: [['checkInTime', 'DESC']],
      include: [{ model: Member, attributes: ['id', 'fullName', 'phone'] }],
    });

    return {
      checkInsToday,
      recentCheckIns,
    };
  }

  /**
   * List all attendance records with pagination.
   */
  static async getAllAttendance(limit = 50, offset = 0) {
    return await Attendance.findAndCountAll({
      limit,
      offset,
      order: [['checkInTime', 'DESC']],
      include: [{ model: Member, attributes: ['id', 'fullName', 'phone'] }],
    });
  }
}
