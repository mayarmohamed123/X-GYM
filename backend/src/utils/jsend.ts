import type { Response } from 'express';
import { JSendResponse } from '../types/index.js';

export function sendSuccess(res: Response, data: any = null, code: number = 200) {
  const response: JSendResponse = {
    status: 'success',
    data,
  };
  return res.status(code).json(response);
}

export function sendFail(res: Response, data: any, code: number = 400) {
  const response: JSendResponse = {
    status: 'fail',
    data,
  };
  return res.status(code).json(response);
}

export function sendError(res: Response, message: string, code: number = 500, errorData: any = null) {
  const response: JSendResponse = {
    status: 'error',
    message,
  };
  if (errorData) {
    response.data = errorData;
  }
  return res.status(code).json(response);
}
