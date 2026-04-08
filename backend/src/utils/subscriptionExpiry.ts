import { Op } from 'sequelize';
import { Subscription } from '../models/index.js';

/** Mark subscriptions past endDate as EXPIRED (batch update). */
export async function refreshSubscriptionStatuses(): Promise<void> {
  const today = new Date().toISOString().slice(0, 10);
  await Subscription.update(
    { status: 'EXPIRED' },
    {
      where: {
        status: 'ACTIVE',
        endDate: { [Op.lt]: today },
      },
    }
  );
}
