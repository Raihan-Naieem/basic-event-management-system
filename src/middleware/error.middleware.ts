import type { ErrorRequestHandler } from "express";

interface CustomError extends Error {
  statusCode?: number;
}

interface errorResponse {
  success: boolean;
  message: string;
}

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  const customError = err as CustomError;
  const statusCode = customError.statusCode || 500;
  const message = customError.statusCode
    ? customError.message
    : "Internal Server Error";

  const response: errorResponse = {
    success: false,
    message: message,
  };

  console.error(customError.stack);

  res.status(statusCode).json(response);
};
