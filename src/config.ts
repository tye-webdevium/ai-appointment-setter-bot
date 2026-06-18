import "dotenv/config";
import { z } from "zod";

const EnvSchema = z.object({
  TELEGRAM_BOT_TOKEN: z.string().min(1),
  OPENAI_API_KEY: z.string().min(1),
  BUSINESS_NAME: z.string().default("Webdevium"),
  BOOKING_URL: z.string().url()
});

export const config = EnvSchema.parse(process.env);
