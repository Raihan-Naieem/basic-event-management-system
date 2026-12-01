import express from "express";
import cors from "cors";
import { errorHandler } from "./middleware/error.middleware";
import { sendResponse } from "./utils/requestFormatter";
import { authRoute } from "./module/auth/route";
import { AppError } from "./utils/AppError";
import { eventRoute } from "./module/event/route";
import { bookingRoute } from "./module/booking/route";
import { testMiddleware } from "./middleware/test.middleware";

const baseURL = "/api/v1";

export const app = express();

// middlewares
app.use(express.json());
app.use(cors());
app.use(testMiddleware);

// all routes
app.use(`${baseURL}/auth`, authRoute);
app.use(`${baseURL}/events`, eventRoute);
app.use(`${baseURL}/bookings`, bookingRoute);

// app.use(`${baseURL}/user`);

app.get("/", (_req, res) => {
  return sendResponse(res, {
    statusCode: 200,
    message: "this is root route",
  });
});

// 404 not found handler
app.use((req, res) => {
  throw new AppError(`route: "${req.originalUrl}"" not found"`, 404);
});

// error middleware last
app.use(errorHandler);
