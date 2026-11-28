import type { Response } from "express";

interface ApiResponse<T> {
  statusCode: number;
  message: string;
  data?: T;
}

export function sendResponse<T>(res: Response, payload: ApiResponse<T>) {
  const { statusCode, message, data } = payload;
  return res.status(statusCode).json({
    success: true,
    message: message,
    data: data,
  });
}
