import type { Response } from "express";

interface ApiResponse<T> {
  statusCode: number;
  success: boolean;
  message: string;
  data?: T;
}

export function sendResponse<T>(res: Response, payload: ApiResponse<T>) {
  const { statusCode, success, message, data } = payload;
  return res.status(statusCode).json({
    success: success,
    message: message,
    data: data,
  });
}
