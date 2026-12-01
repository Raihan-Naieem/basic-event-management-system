import { pool } from "../../config/db";
import type { IUser } from "../auth/interface";
import type { IEvent } from "./interface";
import { dynamicUpdateQueryHelper } from "../../utils/dynamicUpdateQueryHelper";
import { AppError } from "../../utils/AppError";

const getAllEvents = async (): Promise<IEvent[] | undefined> => {
  const { rows } = await pool.query(
    `SELECT * FROM events e
     ORDER BY e.id ASC`,
  );
  return rows as IEvent[] | undefined;
};

// const getEventsByTitle = async () => {};

const getEventsByID = async (id: number) => {
  const { rows } = await pool.query(
    `SELECT e.*, u.name AS name, u.email AS email
     FROM events e
		 JOIN users u ON e.organizer_id = u.id
		 WHERE e.id = $1`,
    [id],
  );

  return rows[0] as (IEvent & IUser) | undefined;
};

const createEvent = async (event: IEvent): Promise<IEvent | undefined> => {
  const {
    title,
    description,
    category,
    date,
    location,
    total_seats,
    available_seats,
    price,
    organizer_id,
  } = event;

  const { rows } = await pool.query(
    `INSERT INTO events
		(title, description, category, date, location, total_seats, available_seats, price, organizer_id)
		VALUES ($1,$2,$3,$4,$5,$6,$7,$8, $9)
		RETURNING *`,
    [
      title,
      description,
      category,
      date,
      location,
      total_seats,
      available_seats,
      price,
      organizer_id,
    ],
  );

  return rows[0] as IEvent | undefined;
};

const updateEventByID = async (id: number, updatedEvent: Partial<IEvent>) => {
  const { updateHelper, values } = dynamicUpdateQueryHelper(updatedEvent);

  const { rows } = await pool.query(
    `UPDATE events SET ${updateHelper} WHERE id = ${id} RETURNING *`,
    values,
  );

  return rows[0] as IEvent;
};

const deleteEventByID = async (id: number): Promise<number> => {
  const { rows } = await pool.query(
    `DELETE FROM events WHERE id = $1 RETURNING id`,
    [id],
  );

  return rows[0];
};

export const eventRepository = {
  getAllEvents,
  getEventsByID,
  createEvent,
  updateEventByID,
  deleteEventByID,
};
