import type { ErrorRequestHandler } from "express";

interface CustomError extends Error {
  statusCode?: number;
}

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  const customError = err as CustomError;
  const statusCode = customError.statusCode || 500;
  const message = customError.statusCode
    ? customError.message
    : "Internal Server Error";

  // TODO: custom error responce interface later

  const response = {
    success: false,
    message: message,
  };

  console.error(customError.stack);

  res.status(statusCode).json(response);
};
