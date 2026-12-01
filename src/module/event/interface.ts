import { z } from "zod/v4";

// cannot do partial() on schemas that has refine

export const EventBaseSchema = z.object({
  title: z.string(),
  description: z.string(),
  category: z.string(),
  date: z.coerce.date(),
  location: z.string(),
  total_seats: z.coerce
    .number()
    .int()
    .min(1, "total seats must be greater then zero"),
  available_seats: z.coerce.number().int().default(0), // available seat is calculated on backend
  price: z.coerce.number().min(0, "price cannot be negative"),
  organizer_id: z.number().optional(),

  created_at: z.string().optional(),
  updated_at: z.string().optional(),
});

export const EventSchema = EventBaseSchema.refine(
  (event) => event.available_seats <= event.total_seats,
  {
    message: "Available seats cannot be more than total seats",
    path: ["available_seats"],
  },
);

export type IEvent = z.infer<typeof EventSchema>;
