import { z } from "zod";

export const passwordFormSchema = z.object({
  old_password: z.string().min(2, {
    message: "Password name must be at least 8 characters.",
  }),
  new_password: z.string().min(2, {
    message: "Password name must be at least 8 characters.",
  }),
});

export const settingsMessageSchema = z.object({
  message: z.string(),
});