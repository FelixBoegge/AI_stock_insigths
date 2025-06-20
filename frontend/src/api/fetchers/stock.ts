import { StockObjType, SupportedStockObjType } from "@/types/entities";
import api from "../axios";
import axios from "axios";

export async function fetchUserStocks(
  userId: string,
): Promise<StockObjType[]> {
  const response = await api.get(`/stocks/${userId}/`);
  return response.data;
}

export async function fetchSupportedStocks(): Promise<SupportedStockObjType[]> {
  const response = await axios.get(`${process.env.NEXT_PUBLIC_FINANCIAL_MODELING_API_URL}?apikey=${process.env.NEXT_PUBLIC_FINANCIAL_MODELING_API_KEY}`);
  return response.data;
}
