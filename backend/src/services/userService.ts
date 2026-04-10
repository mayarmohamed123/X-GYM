import { User, Trainer } from '../models/index.js';
import { hashPassword } from '../utils/password.js';

export class UserService {
  static async createUser(data: any, createdBy: number | null) {
    const existing = await User.findOne({ where: { email: data.email } });
    if (existing) {
      throw new Error('Email already in use');
    }
    const hashedPassword = await hashPassword(data.password);
    const user = await User.create({
      name: data.name,
      email: data.email,
      password: hashedPassword,
      role: data.role,
      status: 'ACTIVE',
      createdBy,
    });

    if (data.role === 'TRAINER') {
      await Trainer.create({
        userId: user.id,
        specialization: data.specialization ?? 'General',
      });
    }

    return await this.getUserById(user.id);
  }

  static async getUserById(id: number) {
    return await User.findByPk(id, {
      attributes: { exclude: ['password'] },
      include: [{ model: Trainer, required: false, attributes: ['id', 'specialization'] }],
    });
  }

  static async listUsers(filters: any) {
    const where: any = {};
    if (filters.role) where.role = filters.role;
    if (filters.status) where.status = filters.status;

    return await User.findAll({
      where,
      attributes: { exclude: ['password'] },
      include: [{ model: Trainer, required: false, attributes: ['id', 'specialization'] }],
      order: [['createdAt', 'DESC']],
    });
  }

  static async updateStatus(id: number, status: 'ACTIVE' | 'REJECTED' | 'PENDING' | 'BANNED') {
    const user = await User.findByPk(id);
    if (!user) {
      throw new Error('User not found');
    }
    return await user.update({ status });
  }

  static async deleteUser(id: number) {
    const user = await User.findByPk(id);
    if (!user) {
      throw new Error('User not found');
    }
    return await user.destroy();
  }
}
