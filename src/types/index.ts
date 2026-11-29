export type Role = "attendee" | "organizer";

export enum USER_ROLE {
  ATTENDEE = "attendee",
  ORGANIZER = "organizer",
}

export interface AuthPayload {
  id: number;
  role: Role;
}
