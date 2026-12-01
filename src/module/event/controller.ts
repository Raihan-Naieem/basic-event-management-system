import type { RequestHandler } from "express";
import { sendResponse } from "../../utils/requestFormatter";
import type { IEvent } from "./interface";
import { eventService } from "./service";
import { AppError } from "../../utils/AppError";
import type { IUser } from "../auth/interface";
import type { AuthPayload } from "../../types";

const getAllEvents: RequestHandler = async (req, res) => {
  const result = await eventService.getAllEvents();

  if (!result) throw new AppError("Failure retriving all events", 404);

  sendResponse<IEvent[]>(res, {
    statusCode: 200,
    message: "Events retrieved successfully",
    data: result,
  });
};

const getEventsByID: RequestHandler = async (req, res) => {
  const { id } = req.params;

  const result = await eventService.getEventsByID(Number(id));

  if (!result)
    throw new AppError(`Failure in retriving events with id ${id}`, 404);

  const { organizer_id, name, email, password, ...resultWithOutUser } = result;

  // organizer details in organizer
  // removed password
  const formattedResult = {
    ...resultWithOutUser,
    organizer_id: organizer_id,
    organizer: {
      id: organizer_id,
      name: name,
      email: email,
    },
  };

  sendResponse(res, {
    statusCode: 200,
    message: "Event retrieved successfully",
    data: formattedResult,
  });
};

const createEvent: RequestHandler = async (req, res) => {
  // event info from req.body
  // organizerId from req.user

  const eventWithOutOrganizerID: IEvent = req.body;
  const organizerID = req.user?.id;

  if (!organizerID) throw new AppError("caller is not an organizer", 403);

  const event: IEvent = {
    ...eventWithOutOrganizerID,
    organizer_id: organizerID,
    available_seats: eventWithOutOrganizerID.total_seats,
  };

  const result = await eventService.createEvent(event);

  if (!result) throw new AppError("Failure in creating event");

  sendResponse(res, {
    statusCode: 201,
    message: "Event created successfully",
    data: result,
  });
};

const updateEventByID: RequestHandler = async (req, res) => {
  const { id } = req.params;
  const user = req.user as AuthPayload;

  // internal server error
  if (!user) throw new AppError();

  const updateUser: Partial<IEvent> = req.body;

  const result: IEvent = await eventService.updateEventByID(
    Number(id),
    user,
    updateUser,
  );

  if (!result)
    throw new AppError(`Failure in updating event with id ${id}`, 404);

  sendResponse(res, {
    statusCode: 200,
    message: "Event updated successfully",
    data: result,
  });
};

const deleteEventByID: RequestHandler = async (req, res) => {
  const { id } = req.params;
  const user = req.user as AuthPayload;

  const result: number = await eventService.deleteEventByID(Number(id), user);

  if (!result)
    throw new AppError(`Failure in deleting event with id ${id}`, 404);

  sendResponse(res, {
    statusCode: 200,
    message: "Event deleted successfully",
    data: null,
  });
};

export const eventController = {
  getAllEvents,
  getEventsByID,
  createEvent,
  updateEventByID,
  deleteEventByID,
};
