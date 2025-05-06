// import { NextRequest } from "next/server";
// import yahooFinance from "yahoo-finance2";

// export async function GET(req: NextRequest) {
//   const { searchParams } = new URL(req.url);
//   const symbol = searchParams.get("symbol");
//   const range = searchParams.get("range") ?? "5d";

//   if (!symbol || typeof symbol !== "string") {
//     return new Response(JSON.stringify({ error: "Missing or invalid symbol" }), {
//       status: 400,
//     });
//   }

//   // Choose interval based on range
//   const getInterval = (range: string) => {
//     switch (range) {
//       case "5d":
//         return "1d";
//       case "1mo":
//         return "1d";
//       case "3mo":
//         return "1d";
//       case "6mo":
//         return "1d";
//       case "1y":
//         return "1wk";
//       case "5y":
//         return "1mo";
//       default:
//         return "1d"; // fallback
//     }
//   };

//   try {
//     const result = await yahooFinance.chart(symbol, {
//       range: range as any,
//       interval: getInterval(range) as any,
//     });

//     if (!result.indicators?.quote?.[0]?.close || !result.timestamp) {
//       throw new Error("Incomplete data from Yahoo Finance");
//     }

//     const prices = result.indicators.quote[0].close;
//     const timestamps = result.timestamp;

//     const formatted = timestamps.map((t: number, i: number) => ({
//       date: new Date(t * 1000),
//       close: prices[i],
//     }));

//     return new Response(JSON.stringify(formatted), { status: 200 });
//   } catch (error) {
//     console.error("Yahoo Finance API error:", error);
//     return new Response(JSON.stringify({ error: (error as Error).message || "Failed to fetch stock data" }), {
//       status: 500,
//     });
//   }
// }


import { NextRequest } from "next/server";
import yahooFinance from "yahoo-finance2";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const symbol = searchParams.get("symbol");
  const range = searchParams.get("range") ?? "5d";

  if (!symbol || typeof symbol !== "string") {
    return new Response(JSON.stringify({ error: "Missing or invalid symbol" }), {
      status: 400,
    });
  }

  const getPeriod = (range: string) => {
    switch (range) {
      case "5d":
      case "1mo":
        return "1d";
      case "3mo":
      case "6mo":
      case "1y":
        return "1wk";
      case "5y":
        return "1mo";
      default:
        return "1d"; // fallback
    }
  };

  // Choose the period parameter based on the range
  const getPeriod1 = (range: string): Date => {
    const now = new Date();
    switch (range) {
      case "5d":
        return new Date(now.setDate(now.getDate() - 5));
      case "1mo":
        return new Date(now.setMonth(now.getMonth() - 1));
      case "3mo":
        return new Date(now.setMonth(now.getMonth() - 3));
      case "6mo":
        return new Date(now.setMonth(now.getMonth() - 6));
      case "1y":
        return new Date(now.setFullYear(now.getFullYear() - 1));
      case "5y":
        return new Date(now.setFullYear(now.getFullYear() - 5));
      default:
        return new Date(now.setDate(now.getDate() - 5)); // fallback
    }
  };

  try {
    // Fetch historical data from Yahoo Finance
    const period1 = getPeriod1(range);
    const period2 = new Date();

    const result = await yahooFinance.historical(symbol, {
      period1,
      period2,
      interval: getPeriod(range),
    });

    if (!result || result.length === 0) {
      throw new Error("No data available for this symbol.");
    }

    // Format the data into the desired structure
    const formatted = result.map((item) => ({
      date: new Date(item.date).toISOString().split("T")[0], // Use ISO format (YYYY-MM-DD)
      close: item.close,
    }));

    return new Response(JSON.stringify(formatted), { status: 200 });
  } catch (error) {
    console.error("Yahoo Finance API error:", error);
    return new Response(
      JSON.stringify({
        error: (error as Error).message || "Failed to fetch stock data",
      }),
      {
        status: 500,
      }
    );
  }
}




// import { NextRequest } from "next/server";
// import yahooFinance from "yahoo-finance2";

// export async function GET(req: NextRequest) {
//   const { searchParams } = new URL(req.url);
//   const symbol = searchParams.get("symbol");
//   const range = searchParams.get("range") ?? "5d"; // Default to 5d if missing

//   if (!symbol || typeof symbol !== "string") {
//     return new Response(JSON.stringify({ error: "Missing or invalid symbol" }), {
//       status: 400,
//     });
//   }

//   try {
//     const result = await yahooFinance.chart(symbol, {
//       range: range as any, // ✅ force as any to avoid type errors
//       interval: "1d",
//     });

//     const prices = result.indicators.quote[0].close;
//     const timestamps = result.timestamp;

//     const formatted = timestamps.map((t: number, i: number) => ({
//       date: new Date(t * 1000),
//       close: prices[i],
//     }));

//     return new Response(JSON.stringify(formatted), { status: 200 });
//   } catch (error) {
//     console.error("Yahoo Finance API error:", error);
//     return new Response(JSON.stringify({ error: "Failed to fetch stock data" }), {
//       status: 500,
//     });
//   }
// }

// import { NextRequest } from "next/server";
// import yahooFinance from "yahoo-finance2";

// export async function GET(req: NextRequest) {
//   const { searchParams } = new URL(req.url);
//   const symbol = searchParams.get("symbol");

//   if (!symbol || typeof symbol !== "string") {
//     return new Response(JSON.stringify({ error: "Missing or invalid symbol" }), {
//       status: 400,
//     });
//   }

//   try {
//     const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
//     const result = await yahooFinance.historical(symbol, {
//       period1: oneWeekAgo,
//       period2: new Date(),
//       interval: "1d",
//     });

//     return new Response(JSON.stringify(result), { status: 200 });
//   } catch (error) {
//     console.error("Yahoo Finance API error:", error);
//     return new Response(JSON.stringify({ error: "Failed to fetch stock data" }), {
//       status: 500,
//     });
//   }
// }