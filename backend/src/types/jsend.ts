export type JSendStatus = 'success' | 'fail' | 'error';

export interface JSendResponse<T = any> {
  status: JSendStatus;
  data?: T;
  message?: string;
  code?: number;
}
