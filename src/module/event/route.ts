import { Router } from "express";
import { asyncHandler } from "../../middleware/asyncHandler.middleware";
import { eventController } from "./controller";
import { EventBaseSchema, EventSchema } from "./interface";
import { auth } from "../../middleware/auth.middleware";
import { USER_ROLE } from "../../types";
import { validateRequest } from "../../middleware/requestValidator.middleware";

const router = Router();

router.get("/", asyncHandler(eventController.getAllEvents));
router.get("/:id", asyncHandler(eventController.getEventsByID));
router.patch(
  "/:id",
  auth([USER_ROLE.ORGANIZER]),
  validateRequest(EventBaseSchema.partial()),
  asyncHandler(eventController.updateEventByID),
);
router.delete(
  "/:id",
  auth([USER_ROLE.ORGANIZER]),
  asyncHandler(eventController.deleteEventByID),
);

router.post(
  "/",
  auth([USER_ROLE.ORGANIZER]),
  validateRequest(EventSchema),
  asyncHandler(eventController.createEvent),
);

// test
router.post(
  "/",
  validateRequest(EventSchema),
  asyncHandler(eventController.createEvent),
);

export const eventRoute = router;
