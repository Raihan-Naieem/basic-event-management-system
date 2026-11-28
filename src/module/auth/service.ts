import { AppError } from "../../utils/AppError";
import type { IUser } from "./interface";
import { authRepository } from "./repository";

// service should throw only business rule error

const getAllUsers = async () => {
  return await authRepository.getAllUsers();
};

const createUser = async (user: IUser): Promise<Omit<IUser, "password">> => {
  const isDuplicateUser = await authRepository.getUserByEmail(user.email);

  if (isDuplicateUser) throw new AppError("Email already exists!", 409);

  const createdUser = await authRepository.createUser(user);
  if (!createdUser) throw new AppError("Failure in creating user");

  const { password, ...userWithoutPassword } = createdUser;
  return userWithoutPassword;
};

const loginUser = async (
  user: Pick<IUser, "email" | "password">,
): Promise<Omit<IUser, "password">> => {
  const loggedInUser = await authRepository.getUserByEmail(user.email);

  if (!loggedInUser) throw new AppError("Failure in login user", 400);

  const { password, ...userWithoutPassword } = loggedInUser;
  return userWithoutPassword;
};

export const authService = {
  getAllUsers,
  createUser,
  loginUser,
};
