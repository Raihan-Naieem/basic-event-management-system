import { z } from "zod/v4";

// FIX: make sure all file read from this enum
enum USER_ROLE {
  ATTENDEE = "attendee",
  ORGANIZER = "organizer",
}

// for validation request body
export const UserSchema = z.object({
  id: z.number().optional(),
  name: z.string().min(4, "user name should be atleast 4 character"),
  email: z.email(),
  password: z.string(),
  role: z.enum(USER_ROLE).optional(),
  created_at: z.string().optional(),
  updated_at: z.string().optional(),
});

export type IUser = z.infer<typeof UserSchema>;

// use ApiResponce from global type
export interface LoginResponce {
  token: string;
  user: Omit<IUser, "password">;
}

// typescript type check
