import { AppError } from "../../utils/AppError";
import type { IEvent } from "./interface";
import { eventRepository } from "./repository";

const getAllEvents = async () => {
  return await eventRepository.getAllEvents();
};

const getEventsByID = async (id: number) => {
  return await eventRepository.getEventsByID(id);
};

const createEvent = async (event: IEvent) => {
  return await eventRepository.createEvent(event);
};

const updateEventByID = async (id: number, updateEvent: Partial<IEvent>) => {
  let event = await eventRepository.updateEventByID(id, updateEvent);

  // TODO: do this after coding booking
  // sum(ticket_books) => sold_seats for booking whose status is confirm
  const sold_seats = 0;
  // if total_seat is updated
  // set available_seat = new_total_seats - sold_seats
  const { total_seats: new_total_seats } = updateEvent;
  if (new_total_seats) {
    const new_available_seat = new_total_seats - sold_seats;
    if (new_available_seat < 0)
      throw new AppError("available seats cannot be negative!", 400);
    event = { ...event, available_seats: new_available_seat }; // update available_seats
  }

  return event;
};

const deleteEventByID = async (id: number) => {
  // TODO: do this after coding booking
  // check if event has any booking with status confirm
  // if yes give 400 Bad Request

  const deleteID = await eventRepository.deleteEventByID(id);
  return deleteID;
};

export const eventService = {
  getAllEvents,
  getEventsByID,
  createEvent,
  updateEventByID,
  deleteEventByID,
};
