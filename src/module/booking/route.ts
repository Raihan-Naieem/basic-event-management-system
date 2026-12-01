import { Router } from "express";
import { validateRequest } from "../../middleware/requestValidator.middleware";
import { BookingSchema } from "./interface";
import { auth } from "../../middleware/auth.middleware";
import { asyncHandler } from "../../middleware/asyncHandler.middleware";
import { bookingController } from "./controller";
import { USER_ROLE } from "../auth/interface";

const router = Router();

router.get(
  "/",
  auth([USER_ROLE.ATTENDEE, USER_ROLE.ORGANIZER]),
  asyncHandler(bookingController.getUserBooking),
);

router.post(
  "/",
  validateRequest(
    BookingSchema.pick({
      event_id: true,
      tickets_booked: true,
    }),
  ),
  auth([USER_ROLE.ATTENDEE, USER_ROLE.ORGANIZER]),
  asyncHandler(bookingController.createBooking),
);

router.patch(
  "/:id/cancel",
  auth([USER_ROLE.ATTENDEE, USER_ROLE.ORGANIZER]),
  asyncHandler(bookingController.cancelBooking),
);

export const bookingRoute = router;
