import { Router } from "express";
import { asyncHandler } from "../../middleware/asyncHandler.middleware";
import { authController } from "./controller";

const router = Router();

// router.get('/')

router.get("/", asyncHandler(authController.getAllUser));
router.post("/signup", asyncHandler(authController.createUser));
router.post("/login", asyncHandler(authController.loginUser));

export const authRoute = router;
