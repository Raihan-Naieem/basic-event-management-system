import { pool } from "../../config/db";
import type { IUser } from "./interface";

const getAllUsers = async (): Promise<IUser[]> => {
  const { rows } = await pool.query(
    `SELECT * FROM users u
		 ORDER BY u.id`,
  );
  return rows as IUser[];
};

const getUserByEmail = async (email: string): Promise<IUser | undefined> => {
  const { rows } = await pool.query(`SELECT * FROM users WHERE email = $1`, [
    email,
  ]);
  return rows[0] as IUser | undefined;
};

const createUser = async (user: IUser): Promise<IUser | undefined> => {
  const { name, email, password, role } = user;

  // if optional role is not given
  if (!role) {
    const { rows } = await pool.query(
      `INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *`,
      [name, email, password],
    );
    return rows[0] as IUser | undefined;
  }

  const { rows } = await pool.query(
    `INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING *`,
    [name, email, password, role],
  );

  return rows[0] as IUser | undefined;
};

export const authRepository = {
  getAllUsers,
  getUserByEmail,
  createUser,
};
