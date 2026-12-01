import { compare, hash } from "bcrypt";
import { sign, type SignOptions } from "jsonwebtoken";
import { config } from "../../config/env";
import type { AuthPayload } from "../../types";
import { AppError } from "../../utils/AppError";
import type { IUser, LoginResponce } from "./interface";
import { authRepository } from "./repository";

const SALT = 10;

// service should throw only business rule error

const getAllUsers = async () => {
  return await authRepository.getAllUsers();
};

const createUser = async (user: IUser): Promise<Omit<IUser, "password">> => {
  const isDuplicateUser = await authRepository.getUserByEmail(user.email);

  if (isDuplicateUser) throw new AppError("Email already exists!", 409);

  const hashedPassword = await hash(user.password, SALT);

  const hashedUser = { ...user, password: hashedPassword };

  const createdUser = await authRepository.createUser(hashedUser);

  if (!createdUser) throw new AppError("Failure in creating user!");

  const { password, ...userWithoutPassword } = createdUser;
  return userWithoutPassword;
};

const loginUser = async (
  user: Pick<IUser, "email" | "password">,
): Promise<LoginResponce> => {
  const loggedInUser = await authRepository.getUserByEmail(user.email);

  if (!loggedInUser) throw new AppError("Email does not exist!!", 404);

  const isSamePassword = await compare(user.password, loggedInUser.password);

  if (!isSamePassword) throw new AppError("Invalid password!", 400);

  const jwtPayLoad = {
    id: loggedInUser.id,
    role: loggedInUser.role,
  } as AuthPayload;

  // TODO: put jwt stuff in utils
  const accessToken = sign(jwtPayLoad, config.JWT_SECRET, {
    expiresIn: config.JWT_EXPIRES_IN as SignOptions["expiresIn"], // weird typescript error with out the as stuff
  });
  const { password, ...userWithoutPassword } = loggedInUser;
  return { token: accessToken, user: userWithoutPassword };
};

export const authService = {
  getAllUsers,
  createUser,
  loginUser,
};
