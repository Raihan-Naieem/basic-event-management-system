import { z } from "zod/v4";

// for validation request body
export const UserSchema = z.object({
  name: z.string().min(4, "user name should be atleast 4 character"),
  email: z.email(),
  password: z.string(),
  role: z.enum(["attendee", "organizer"]).optional(),
});

export type IUser = { id: number } & z.infer<typeof UserSchema>;
export interface LoginResponce {
  token: string;
  user: Omit<IUser, "password">;
}

// typescript type check
