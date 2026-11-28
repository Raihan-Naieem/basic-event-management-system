import { z } from "zod/v4";

// for validation request body
const UserSchema = z.object({
  name: z.string().min(4, "user name should be atleast 4 character"),
  email: z.email(),
  password: z.string(),
  role: z.enum(["attendee", "organizer"]).optional(),
});

// typescript type check
export type IUser = { id: number } & z.infer<typeof UserSchema>;
