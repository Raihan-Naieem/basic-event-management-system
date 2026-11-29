import { Router, type RequestHandler } from "express";
import { asyncHandler } from "../../middleware/asyncHandler.middleware";
import { authController } from "./controller";
import { sendResponse } from "../../utils/requestFormatter";
import { USER_ROLE, type Role } from "../../types";
import { auth } from "../../middleware/auth.middleware";

const router = Router();

router.get("/", asyncHandler(authController.getAllUser));
router.post("/signup", asyncHandler(authController.createUser));
router.post("/login", asyncHandler(authController.loginUser));

// test attendee
const test1: RequestHandler = async (req, res) => {
  sendResponse(res, {
    statusCode: 200,
    message: "attendee detected",
  });
};

const test2: RequestHandler = async (req, res) => {
  sendResponse(res, {
    statusCode: 200,
    message: "organizer detected",
  });
};

router.get("/attendee", auth([USER_ROLE.ATTENDEE] as any), asyncHandler(test1));
router.get(
  "/organizer",
  auth([USER_ROLE.ORGANIZER] as any),
  asyncHandler(test2),
);

export const authRoute = router;
