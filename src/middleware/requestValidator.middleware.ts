import type { RequestHandler } from "express";
import type { ZodType } from "zod";
import { AppError } from "../utils/AppError";

// validates req.body using zod

export const validateRequest = (schema: ZodType): RequestHandler => {
  return (req, _res, next) => {
    const parse = schema.safeParse(req.body);

    console.log(parse.error?.message);
    console.log(parse.error?.stack);

    if (!parse.success)
      throw new AppError(
        parse.error.issues[0]?.message ?? "Invalid Request Body",
        400,
        parse.error as any,
      );

    req.body = parse.data;

    console.log("Zod: Request Body parsed successfully!");
    next();
  };
};
