import { z } from "zod";

export { profileFormSchema } from "./profiles";
export { loginFormSchema, registerFormSchema } from "./authentication";

export const stockFormSchema = z.object({
  user: z.string(),
  stock_name: z.string().min(2, {
    message: "Stock name must be at least 2 characters.",
  }),
  stock_short_name: z.string().min(2, {
    message: "Stock short name must be at least 2 characters.",
  }),
});
