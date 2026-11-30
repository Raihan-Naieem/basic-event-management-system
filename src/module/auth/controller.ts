import type { RequestHandler } from "express";
import { authService } from "./service";
import { sendResponse } from "../../utils/requestFormatter";
import type { IUser, LoginResponce } from "./interface";
import { AppError } from "../../utils/AppError";

// only errors like undefine results from service should be in here

const getAllUser: RequestHandler = async (_req, res) => {
  const result = await authService.getAllUsers();
  if (!result) throw new AppError("Failure retriving all users");

  sendResponse<IUser[]>(res, {
    statusCode: 200,
    message: "All users retrived successfully!",
    data: result,
  });
};

const createUser: RequestHandler = async (req, res) => {
  const user: IUser = req.body;
  const result = await authService.createUser(user);
  if (!result) throw new AppError("Failure in creating user");

  sendResponse<Omit<IUser, "password">>(res, {
    statusCode: 201,
    message: "Created user successfully!",
    data: result,
  });
};

const loginUser: RequestHandler = async (req, res) => {
  const user: Pick<IUser, "email" | "password"> = req.body;
  const result = await authService.loginUser(user);
  if (!result) throw new AppError("Failure in user login");
  sendResponse<LoginResponce>(res, {
    statusCode: 200,
    message: "user logged in successfully!",
    data: result,
  });
};

export const authController = {
  getAllUser,
  createUser,
  loginUser,
};
