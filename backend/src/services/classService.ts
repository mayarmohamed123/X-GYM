import { GymClass, Trainer, User } from '../models/index.js';

export class ClassService {
  static async listClasses(filters: { trainerId?: number } = {}) {
    return await GymClass.findAll({
      where: filters,
      include: [
        {
          model: Trainer,
          include: [{ model: User, attributes: ['id', 'name', 'email'] }],
        },
      ],
      order: [['name', 'ASC']],
    });
  }

  static async createClass(data: any) {
    const trainer = await Trainer.findByPk(data.trainerId);
    if (!trainer) {
      throw new Error('Trainer not found');
    }
    const user = await User.findByPk(trainer.userId);
    if (!user || user.status !== 'ACTIVE') {
      throw new Error('Trainer account is not active');
    }

    const gymClass = await GymClass.create({
      name: data.name,
      trainerId: data.trainerId,
      schedule: data.schedule,
      capacity: data.capacity ?? 20,
    });

    return await this.getClassById(gymClass.id);
  }

  static async getClassById(id: number) {
    return await GymClass.findByPk(id, {
      include: [
        {
          model: Trainer,
          include: [{ model: User, attributes: ['id', 'name', 'email'] }],
        },
      ],
    });
  }

  static async updateClass(id: number, data: any) {
    const gymClass = await GymClass.findByPk(id);
    if (!gymClass) {
      throw new Error('Class not found');
    }

    if (data.trainerId) {
      const trainer = await Trainer.findByPk(data.trainerId);
      if (!trainer) {
        throw new Error('Trainer not found');
      }
    }

    await gymClass.update(data);
    return await this.getClassById(id);
  }

  static async deleteClass(id: number) {
    const gymClass = await GymClass.findByPk(id);
    if (!gymClass) {
      throw new Error('Class not found');
    }
    return await gymClass.destroy();
  }
}
