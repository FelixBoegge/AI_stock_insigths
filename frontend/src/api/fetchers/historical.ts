// import axios from "axios";

// export const getOneWeekHistory = async (symbol: string) => {
//   const res = await axios.get(`/api/stocks/history?symbol=${symbol}`);
//   return res.data;
// };

// import yahooFinance from "yahoo-finance2";

// export async function getStockHistory(symbol: string, range: string) {
//   const result = await yahooFinance.chart(symbol, {
//     range: range, // "5d", "1mo", "3mo", "6mo", etc.
//     interval: "1d",
//   });

//   const prices = result.indicators.quote[0].close;
//   const timestamps = result.timestamp;

//   return timestamps.map((t, i) => ({
//     date: new Date(t * 1000),
//     close: prices[i],
//   }));
// }

import axios from "@/api/axiosLocal"; // now using internal instance

export const getStockHistory = async (symbol: string, range: string) => {
  try {
    const res = await axios.get(`/api/stocks/history?symbol=${symbol}&range=${range}`);
    if (!res.data || res.data.length === 0) {
      throw new Error("No data received from the API");
    }
    return res.data;
  } catch (error) {
    console.error("Error fetching stock history:", error);
    throw error;
  }
};

