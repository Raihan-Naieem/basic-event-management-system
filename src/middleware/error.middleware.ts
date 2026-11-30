import type { ErrorRequestHandler } from "express";
import { AppError } from "../utils/AppError";
import { success } from "zod";

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  console.error(err.stack || "no stack");
  // if our custom appError
  if (err instanceof AppError) {
    return res
      .status(err.statusCode)
      .json({ success: false, message: err.message });
  }

  // for any other error we should not give error information
  return res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
};
