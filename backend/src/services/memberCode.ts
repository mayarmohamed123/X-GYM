import { Member } from '../models/index.js';
import { Op } from 'sequelize';

/** Resolve member from QR/barcode payload: `XGYM:{id}`, numeric id, or phone. */
export async function findMemberByScanCode(code: string): Promise<Member | null> {
  const raw = code.trim();
  if (!raw) return null;

  const prefixed = raw.match(/^XGYM:(\d+)$/i);
  if (prefixed) {
    const m = await Member.findByPk(Number(prefixed[1]));
    if (m) return m;
  }

  if (/^\d+$/.test(raw)) {
    const byId = await Member.findByPk(Number(raw));
    if (byId) return byId;
    const byPhone = await Member.findOne({ where: { phone: raw } });
    if (byPhone) return byPhone;
    return null;
  }

  return Member.findOne({
    where: { phone: { [Op.like]: raw } },
  });
}

export function formatMemberQrPayload(memberId: number): string {
  return `XGYM:${memberId}`;
}
