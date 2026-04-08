import type { Response, NextFunction } from 'express';
import type { AuthRequest } from '../middleware/auth.js';
import { MemberService } from '../services/memberService.js';
import { memberCreateSchema, memberUpdateSchema } from '../validators/schemas.js';
import { sendSuccess, sendFail } from '../utils/jsend.js';

export async function createMember(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const body = memberCreateSchema.parse(req.body);
    const member = await MemberService.createMember({
      fullName: body.fullName,
      phone: body.phone,
      email: body.email || null,
      age: body.age ?? null,
      gender: body.gender ?? null,
      status: body.status ?? 'ACTIVE',
    });
    return sendSuccess(res, { member }, 201);
  } catch (e: any) {
    if (e.message === 'Phone already registered') {
      return sendFail(res, { phone: e.message }, 409);
    }
    next(e);
  }
}

export async function listMembers(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';
    const page = Math.max(1, Number(req.query.page) || 1);
    const pageSize = Math.min(100, Math.max(1, Number(req.query.pageSize) || 20));

    const result = await MemberService.listMembers(search, page, pageSize);
    return sendSuccess(res, result);
  } catch (e) {
    next(e);
  }
}

export async function getMember(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const member = await MemberService.getMemberById(id);
    if (!member) {
      return sendFail(res, { id: 'Member not found' }, 404);
    }
    return sendSuccess(res, { member });
  } catch (e) {
    next(e);
  }
}

export async function updateMember(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const body = memberUpdateSchema.parse(req.body);
    
    // Extract only defined fields for update
    const updateData: any = {};
    if ('fullName' in body && body.fullName !== undefined) updateData.fullName = body.fullName;
    if ('phone' in body && body.phone !== undefined) updateData.phone = body.phone;
    if ('email' in body) updateData.email = body.email || null;
    if ('age' in body) updateData.age = body.age ?? null;
    if ('gender' in body) updateData.gender = body.gender ?? null;
    if ('status' in body && body.status !== undefined) updateData.status = body.status;

    const member = await MemberService.updateMember(id, updateData);
    return sendSuccess(res, { member });
  } catch (e: any) {
    if (e.message === 'Member not found') {
      return sendFail(res, { id: e.message }, 404);
    }
    if (e.message === 'Phone already in use') {
      return sendFail(res, { phone: e.message }, 409);
    }
    next(e);
  }
}

export async function deleteMember(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    await MemberService.deleteMember(id);
    return sendSuccess(res, null, 204);
  } catch (e: any) {
    if (e.message === 'Member not found') {
      return sendFail(res, { id: e.message }, 404);
    }
    next(e);
  }
}
