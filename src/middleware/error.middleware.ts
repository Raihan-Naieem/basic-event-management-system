import type { ErrorRequestHandler } from "express";
import { AppError } from "../utils/AppError";

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  console.error(error.stack || "no stack");
  // if our custom appError
  if (error instanceof AppError) {
    if (error.errors) {
      return res.status(error.statusCode).json({
        success: false,
        message: error.message,
        errors: error.errors,
      });
    }
    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
    });
  }

  // for any other error we should not give error information
  return res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
};
