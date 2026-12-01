import { USER_ROLE, type AuthPayload } from "../../types";
import { AppError } from "../../utils/AppError";
import type { IEvent } from "../event/interface";
import { eventRepository } from "../event/repository";
import { BOOKING_STATUS, type IBooking } from "./interface";
import { bookingRepository } from "./repository";

// for future me: this needs a transaction
const bookEventTickets = async (
  { event_id, tickets_booked }: Pick<IBooking, "event_id" | "tickets_booked">,
  user: AuthPayload,
) => {
  const event = await eventRepository.getEventsByID(event_id);

  if (!event) throw new AppError("Event does not exist", 404);

  if (user.role === USER_ROLE.ORGANIZER)
    throw new AppError("Organizers cannot book their own events!", 403);

  if (Date.now() > event.date.getTime())
    throw new AppError("Cannot book, event date already passed!", 400);

  // cannot ticket seats that exceeds available seats
  if (tickets_booked > event.available_seats) {
    console.log(`ticket book: ${tickets_booked}`);
    console.log(` available seat: ${event.available_seats}`);
    throw new AppError("Insufficient seats", 400);
  }

  const total_price = event.price * tickets_booked;

  const createBooking = await bookingRepository.createBooking({
    event_id,
    attendee_id: user.id,
    tickets_booked,
    total_price,
  });

  // default internel server error
  if (!createBooking) {
    console.log(
      "failed calling bookingRepository.createBooking in bookingService",
    );
    throw new AppError();
  }

  const reduce_available_seats = event.available_seats - tickets_booked;

  const updatedEvent = await eventRepository.updateEventByID(event_id, {
    available_seats: reduce_available_seats,
  });

  // default internel server error
  if (!updatedEvent) {
    console.log(
      "failed calling eventRepository.updateEventByID in bookingService",
    );
    throw new AppError();
  }

  return await bookingRepository.bookEventTickets({
    event_id,
    tickets_booked,
    attendee_id: user.id,
  });
};

const getUserBooking = async (userID: number) => {
  const booking = await bookingRepository.getBookingByID(userID);
  if (!booking) throw new AppError("Booking not found", 404);

  return (await bookingRepository.getUserBookings(userID)) as IBooking & IEvent;
};

const cancelBooking = async (id: number, userID: number) => {
  const booking = await bookingRepository.getBookingByID(id);
  if (!booking) throw new AppError("Booking not found", 404);
  const event = await eventRepository.getEventsByID(booking.event_id);
  if (!event) throw new AppError("Event not found", 404);

  if (userID !== booking.attendee_id) throw new AppError("Forbidden!", 403);

  if (booking.status === BOOKING_STATUS.CANCELLED)
    throw new AppError("Cannot cancel already cancelled booking", 409);

  if (Date.now() >= event.date.getTime())
    throw new AppError(
      "A booking cannot be cancelled after the event has started",
      400,
    );

  // book cancel => extra seat slots opens
  const increase_available_seats =
    event.available_seats + booking.tickets_booked;

  const updateEvent = await eventRepository.updateEventByID(booking.event_id, {
    available_seats: increase_available_seats,
  });

  if (!updateEvent) {
    console.log("something went wrong when updating event on bookingRepo");
    throw new AppError();
  }

  return await bookingRepository.cancelBooking(id, userID);
};

export const bookingService = {
  bookEventTickets,
  getUserBooking,
  cancelBooking,
};
