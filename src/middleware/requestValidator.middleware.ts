import type { RequestHandler } from "express";
import type { ZodType } from "zod";
import { AppError } from "../utils/AppError";

// validates req.body using zod
export const validateRequest = (schema: ZodType): RequestHandler => {
  return (req, _res, next) => {
    const parse = schema.safeParse(req.body);

    console.log(parse.error?.message);
    console.log(parse.error?.stack);

    if (!parse.success) {
      // copy paste stuff
      const errors = parse.error.issues.map((issue) => ({
        field: issue.path.join(".") || "body",
        message: issue.message,
      }));

      throw new AppError("failure in validating request", 400, errors);
    }

    req.body = parse.data;

    console.log("Zod: req body parsed!");
    next();
  };
};
