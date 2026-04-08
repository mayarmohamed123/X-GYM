import { Trainer, User, GymClass } from '../models/index.js';

export class TrainerService {
  static async getTrainerProfile(userId: number) {
    return await Trainer.findOne({
      where: { userId },
      include: [
        { model: User, attributes: { exclude: ['password'] } },
        { model: GymClass },
      ],
    });
  }

  static async listTrainers() {
    return await Trainer.findAll({
      include: [
        { model: User, attributes: { exclude: ['password'] } },
      ],
    });
  }
}
