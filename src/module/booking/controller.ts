import type { RequestHandler } from "express";
import type { AuthPayload } from "../../types";
import { bookingRepository } from "./repository";
import { bookingService } from "./service";
import type { IBooking } from "./interface";
import { sendResponse } from "../../utils/requestFormatter";
import { AppError } from "../../utils/AppError";

const createBooking: RequestHandler = async (req, res) => {
  const user = req.user;

  if (!user) throw new AppError();

  const { event_id, tickets_booked } = req.body as Pick<
    IBooking,
    "event_id" | "tickets_booked"
  >;

  const result = await bookingService.createBooking(
    { event_id, tickets_booked },
    user,
  );

  if (!result) throw new AppError("Failure booking tickets", 404);

  sendResponse(res, {
    statusCode: 201,
    message: "Ticket booked successfully",
    data: result,
  });
};

const getUserBooking: RequestHandler = async (req, res) => {
  const userID = req.user?.id;
  if (!userID) throw new AppError();

  const results = await bookingService.getUserBooking(userID);
  if (!results) throw new AppError("Failure retriving bookings", 404);

  if (results.length === 0) {
    return sendResponse(res, {
      statusCode: 200,
      message: "Bookings retrieved successfully",
      data: [],
    });
  }

  const formattedResults = results.map((result) => {
    const { event_id, title, date, location } = result;
    return {
      id: result.id,
      event: {
        id: event_id,
        title: title,
        date: date,
        location: location,
      },
      tickets_booked: result.tickets_booked,
      total_price: result.total_price,
      status: result.status,
      created_at: result.created_at,
    };
  });

  sendResponse(res, {
    statusCode: 200,
    message: "Bookings retrieved successfully",
    data: formattedResults,
  });
};

const cancelBooking: RequestHandler = async (req, res) => {
  const { id } = req.params;
  const userID = req.user?.id;
  if (!userID) throw new AppError();

  const result = await bookingService.cancelBooking(Number(id), Number(userID));

  if (!result) throw new AppError("Failure cancelling booking", 404);

  sendResponse(res, {
    statusCode: 200,
    message: "Booking cancelled successfully",
    data: result,
  });
};

export const bookingController = {
  createBooking,
  getUserBooking,
  cancelBooking,
};
