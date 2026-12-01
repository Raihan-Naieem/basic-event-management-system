export type Role = "attendee" | "organizer";

// FIX: refector code to use USER_ROLE from interface
export enum USER_ROLE {
  ATTENDEE = "attendee",
  ORGANIZER = "organizer",
}

export interface AuthPayload {
  id: number;
  role: Role;
}
