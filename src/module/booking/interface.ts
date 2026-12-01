import { z } from "zod/v4";

export enum BOOKING_STATUS {
  CONFIRMED = "confirmed",
  CANCELLED = "cancelled",
}

export const BookingSchema = z.object({
  id: z.number().nonoptional(),
  event_id: z.number().nonoptional(),
  attendee_id: z.number().nonoptional(),

  tickets_booked: z.number().min(1).nonoptional(),
  total_price: z.number().min(0).nonoptional(),
  status: z.enum(BOOKING_STATUS).default(BOOKING_STATUS.CONFIRMED),

  created_at: z.string().optional(),
  updated_at: z.string().optional(),
});

export type IBooking = z.infer<typeof BookingSchema>;
