import type { RequestHandler } from "express";
import type { ZodType } from "zod";
import { AppError } from "../utils/AppError";

// validates req.body using zod

export const validate = (schema: ZodType): RequestHandler => {
  return (req, _res, next) => {
    const parse = schema.safeParse(req.body);

    if (!parse.success) throw new AppError("Invalid Request Body", 400);

    req.body = parse.data;

    console.log("Zod: Request Body parsed successfully!");
    next();
  };
};
