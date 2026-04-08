import { User } from './User.js';
import { Trainer } from './Trainer.js';
import { Member } from './Member.js';
import { Subscription } from './Subscription.js';
import { Payment } from './Payment.js';
import { Attendance } from './Attendance.js';
import { GymClass } from './GymClass.js';
import { Expense } from './Expense.js';

User.belongsTo(User, { as: 'creator', foreignKey: 'createdBy' });

Trainer.belongsTo(User, { foreignKey: 'userId' });
User.hasOne(Trainer, { foreignKey: 'userId' });

Member.hasMany(Subscription, { foreignKey: 'memberId' });
Subscription.belongsTo(Member, { foreignKey: 'memberId' });

Member.hasMany(Payment, { foreignKey: 'memberId' });
Payment.belongsTo(Member, { foreignKey: 'memberId' });

Subscription.hasMany(Payment, { foreignKey: 'subscriptionId' });
Payment.belongsTo(Subscription, { foreignKey: 'subscriptionId' });

Member.hasMany(Attendance, { foreignKey: 'memberId' });
Attendance.belongsTo(Member, { foreignKey: 'memberId' });

Trainer.hasMany(GymClass, { foreignKey: 'trainerId' });
GymClass.belongsTo(Trainer, { foreignKey: 'trainerId' });

export { User, Trainer, Member, Subscription, Payment, Attendance, GymClass, Expense };
