import { z } from "zod/v4";

const environmentSchema = z.object({
  DATABASE_URL: z.string().nonempty("database url cannot be empty"),
  PORT: z.coerce.number().min(1, "port cannot be empty").default(3000),
  JWT_SECRET: z.string().nonempty("jwt secret cannot be empty"),
  JWT_EXPIRES_IN: z.string().default("7d"),
});

export const config = environmentSchema.safeParse(process.env);
