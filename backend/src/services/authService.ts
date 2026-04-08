import { User, Trainer } from '../models/index.js';
import { hashPassword, verifyPassword } from '../utils/password.js';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/jwt.js';

export class AuthService {
  static async registerTrainer(data: any) {
    const existing = await User.findOne({ where: { email: data.email } });
    if (existing) {
      throw new Error('Email already registered');
    }
    const hashedPassword = await hashPassword(data.password);
    const user = await User.create({
      name: data.name,
      email: data.email,
      password: hashedPassword,
      role: 'TRAINER',
      status: 'PENDING',
      createdBy: null,
    });
    await Trainer.create({
      userId: user.id,
      specialization: data.specialization ?? 'General',
    });
    return user;
  }

  static async login(data: any) {
    const user = await User.findOne({ where: { email: data.email } });
    if (!user) {
      throw new Error('Invalid credentials');
    }
    const ok = await verifyPassword(data.password, user.password);
    if (!ok) {
      throw new Error('Invalid credentials');
    }
    if (user.status !== 'ACTIVE') {
      const error = new Error('Account not active') as any;
      error.status = user.status;
      throw error;
    }

    const accessToken = signAccessToken(user.id, user.role);
    const refreshToken = signRefreshToken(user.id);

    const userObj = user.get({ plain: true }) as any;
    delete userObj.password;

    return {
      accessToken,
      refreshToken,
      user: userObj,
    };
  }

  static async refreshToken(token: string) {
    try {
      const payload = verifyRefreshToken(token);
      const user = await User.findByPk(payload.sub);
      if (!user || user.status !== 'ACTIVE') {
        throw new Error('Invalid refresh token');
      }
      const accessToken = signAccessToken(user.id, user.role);
      const refreshToken = signRefreshToken(user.id);
      return { accessToken, refreshToken };
    } catch {
      throw new Error('Invalid refresh token');
    }
  }
}
