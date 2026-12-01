import { pool } from "../../config/db";
import type { IEvent } from "../event/interface";
import { BOOKING_STATUS, type IBooking } from "./interface";

const getUserBooking = async (userID: number) => {
  console.log(`db user id : ${userID}`);
  const { rows } = await pool.query(
    `SELECT b.*, e.date AS date, e.title AS title, e.location AS location
     FROM bookings b
		 JOIN events e ON b.event_id = e.id
		 WHERE attendee_id = $1
		 ORDER BY b.created_at DESC`,
    [userID],
  );

  return rows as (IBooking & IEvent)[];
};

const getBookingByID = async (id: number) => {
  const { rows } = await pool.query(
    `SELECT * FROM bookings
		 WHERE id = $1`,
    [id],
  );

  return rows[0] as IBooking | undefined;
};

const getBookingsByEventID = async (eventID: number) => {
  const { rows } = await pool.query(
    `SELECT * FROM bookings
		 WHERE event_id = $1`,
    [eventID],
  );

  return rows as IBooking[];
};

const createBooking = async ({
  event_id,
  attendee_id,
  tickets_booked,
  total_price,
}: Partial<IBooking>) => {
  const { rows } = await pool.query(
    `INSERT INTO bookings
		(event_id, attendee_id, tickets_booked, total_price)
		VALUES ($1,$2,$3,$4)
		RETURNING *`,
    [event_id, attendee_id, tickets_booked, total_price],
  );

  return rows[0] as IBooking | undefined;
};

const cancelBooking = async (id: number, userID: number) => {
  const { rows } = await pool.query(
    `UPDATE bookings
		 SET status = $3
		 WHERE id = $1 and attendee_id = $2
		 RETURNING *`,
    [id, userID, BOOKING_STATUS.CANCELLED],
  );

  return rows[0] as IBooking | undefined;
};

export const bookingRepository = {
  getUserBooking,
  getBookingByID,
  getBookingsByEventID,
  createBooking,
  cancelBooking,
};
