import type { AuthPayload } from "../../types";
import { AppError } from "../../utils/AppError";
import { BOOKING_STATUS } from "../booking/interface";
import { bookingRepository } from "../booking/repository";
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

const updateEventByID = async (
  id: number,
  user: AuthPayload,
  updateEvent: Partial<IEvent>,
) => {
  if (Object.keys(updateEvent).length === 0)
    throw new AppError("No fields given", 400);

  const event = await eventRepository.getEventsByID(id);
  if (!event) throw new AppError("Event not found", 404);

  // role is organizer (already checked via RBA middleware)
  // only passes when organizer from token matches events organizer
  if (event.organizer_id !== user.id)
    throw new AppError("Event can be updated only by the event organizer", 403);

  // total sold seats is counted by computing every bookings (whose status is confirm) of a event
  const bookings = await bookingRepository.getBookingsByEventID(id);
  let sumOfTicketBooks = 0;

  bookings.forEach((booking) => {
    if (booking.status === BOOKING_STATUS.CONFIRMED) {
      sumOfTicketBooks += booking.tickets_booked;
    }
  });
  const sold_seats = sumOfTicketBooks;

  // if total_seat is updated, then update available seats
  const { total_seats: new_total_seats } = updateEvent;

  if (new_total_seats && new_total_seats < 1)
    throw new AppError("Total sits must be greater then zero", 400);

  if (new_total_seats) {
    const new_available_seat = new_total_seats - sold_seats;
    if (new_available_seat < 0)
      throw new AppError("available seats cannot be negative!", 400);
    updateEvent = { ...updateEvent, available_seats: new_available_seat }; // update available_seats
  }

  return await eventRepository.updateEventByID(id, updateEvent);
};

const deleteEventByID = async (id: number, user: AuthPayload) => {
  const event = await eventRepository.getEventsByID(id);
  if (!event) throw new AppError("Event not found", 404);

  // role is organizer (already checked via RBA middleware)
  // only passes when organizer from token matches events organizer
  if (event.organizer_id !== user.id)
    throw new AppError("Event can be deleted only by the event organizer", 403);

  // checks if event has any booking with status confirm
  const bookings = await bookingRepository.getBookingsByEventID(id);
  const hasBookingWithStatusConfirm = bookings.some(
    (booking) => booking.status === BOOKING_STATUS.CONFIRMED,
  );

  if (hasBookingWithStatusConfirm)
    throw new AppError("Cannot delete event with confirm bookings", 400);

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
