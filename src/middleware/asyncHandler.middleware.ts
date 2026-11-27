import type { RequestHandler } from "express";

export const asyncHandler = (func: RequestHandler): RequestHandler => {
  return async (req, res, next) => {
    try {
      await func(req, res, next);
    } catch (error) {
      next(error);
    }
  };
};
