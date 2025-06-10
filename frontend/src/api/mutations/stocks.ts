import { z } from "zod";
import api from "../axios";
import { stockFormSchema } from "@/schemas";
import { StockObjType } from "@/types/entities";

type StockFormType = z.infer<typeof stockFormSchema>;

export async function deleteStock(
  userId: string,
  stockId: string,
): Promise<void> {
  const response = await api.delete(`/stocks/${userId}/${stockId}/`);
  return response.data;
}

export async function createStock(
  userId: string,
  form: StockFormType,
): Promise<StockObjType> {
    console.log("Creating stock with userId:", userId, "and form:", form);
  const response = await api.post(`/stocks/${userId}/`, form);
  return response.data;
}
