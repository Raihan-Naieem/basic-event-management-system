import { Router } from "express";
import { asyncHandler } from "../../middleware/asyncHandler.middleware";
import { authController } from "./controller";
import { validateRequest } from "../../middleware/requestValidator.middleware";
import { UserSchema } from "./interface";

const router = Router();

router.get("/", asyncHandler(authController.getAllUser));
router.post(
  "/signup",
  validateRequest(UserSchema),
  asyncHandler(authController.createUser),
);
router.post(
  "/login",
  validateRequest(
    UserSchema.pick({
      email: true,
      password: true,
    }),
  ),
  asyncHandler(authController.loginUser),
);

export const authRoute = router;
