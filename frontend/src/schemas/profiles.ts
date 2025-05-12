import { z } from "zod";

export const profileFormSchema = z.object({
  user: z.string(),
  profile_name: z.string().min(2, {
    message: "Profile name must be at least 2 characters.",
  }),
  location: z.string().min(2, {
    message: "Location must be at least 2 characters.",
  }),
  risk_appetite: z.enum(["high", "medium", "low"] as const),
  investment_time_horizon: z.enum(["short", "medium", "long"] as const),
  esg_preferences: z.string().min(2, {
    message: "Preferences must be at least 2 characters.",
  }),
  stock_types: z.string().min(2, {
    message: "Stock types must be at least 2 characters.",
  }),
});
