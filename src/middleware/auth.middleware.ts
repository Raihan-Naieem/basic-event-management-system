import { verify } from "jsonwebtoken";
import { USER_ROLE, type AuthPayload, type Role } from "../types";
import { AppError } from "../utils/AppError";
import { asyncHandler } from "./asyncHandler.middleware";
import { config } from "../config/env";

export const auth = (roles: Role[]) => {
  return asyncHandler(async (req, res, next) => {
    // token from
    // authorization: {token}
    // authorization: Bearer {token}
    //                ^^^^^^^
    //                1234567

    let token = req.headers.authorization;
    if (!token) throw new AppError("Missing token", 401);

    if (token.startsWith("Bearer")) token = token.slice(7);

    let decode = null;

    try {
      decode = verify(token, config.JWT_SECRET) as AuthPayload;
    } catch (error: any) {
      throw new AppError("Invalid token", 401);
    }

    if (!decode) throw new AppError();

    if (roles.length === 0 || !roles.includes(decode.role))
      throw new AppError("Insufficient Permission!", 403);

    console.log(decode);
    req.user = { id: decode.id, role: decode.role };

    next();
  });
};
