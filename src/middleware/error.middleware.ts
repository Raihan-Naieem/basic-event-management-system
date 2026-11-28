import type { ErrorRequestHandler } from "express";
import { AppError } from "../utils/AppError";
import { success } from "zod";

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  // if our custom appError
  if (err instanceof AppError) {
    if (!err.errors) {
      return res
        .status(err.statusCode)
        .json({ success: false, message: err.message });
    }
    return res
      .status(err.statusCode)
      .json({ success: false, message: err.message, errors: err.errors });
  }

  // in dev
  return res.status(400).json({
    success: false,
    message: err.message || "no message",
    stack: err.stack || "no stack",
  });

  // // for any other error we should not give error information
  // return res.status(500).json({
  //   success: false,
  //   message: "Internal Server Error",
  // });
};
