import { StockObjType } from "@/types/entities";
import api from "../axios";

export async function fetchUserStocks(
  userId: string,
): Promise<StockObjType[]> {
  const response = await api.get(`/stocks/${userId}/`);
  return response.data;
}
