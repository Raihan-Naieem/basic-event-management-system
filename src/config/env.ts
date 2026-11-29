import { z } from "zod/v4";

const environmentSchema = z.object({
  DATABASE_URL: z
    .string()
    .nonempty("database url cannot be empty")
    .nonoptional(),
  PORT: z.coerce
    .number()
    .min(1, "port cannot be empty")
    .default(3000)
    .nonoptional(),
  JWT_SECRET: z
    .string()
    .nonempty("jwt secret cannot be empty")
    .default("dev")
    .nonoptional(),
  JWT_EXPIRES_IN: z.string().default("7d").nonoptional(),
});

const result = environmentSchema.safeParse(process.env);

if (!result.success) {
  console.error("Invalid environment variables:");
  process.exit(1);
}

export const config = result.data;
