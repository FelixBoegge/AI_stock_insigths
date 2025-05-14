"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { TrendingUp } from "lucide-react";
import { CartesianGrid, Line, LineChart, XAxis, YAxis, Tooltip } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartTooltipContent } from "@/components/ui/chart";
import { getStockHistory } from "@/api/fetchers/historical";

const chartConfig = {
  close: {
    label: "Close Price",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

const RANGES = [
  { label: "5D", value: "5d" },
  { label: "1M", value: "1mo" },
  { label: "3M", value: "3mo" },
  { label: "6M", value: "6mo" },
  { label: "1Y", value: "1y" },
  { label: "5Y", value: "5y" }
];

export default function StocksGraph() {
  const [chartData, setChartData] = useState<{ date: string; close: number }[]>([]);
  const [range, setRange] = useState<string>("5d"); // default to 5 days
  const pathname = usePathname();
  const [ticker, setTicker] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (!pathname) return;
    const pathParts = pathname.split("/");
    const tickerFromPath = pathParts[2];
    if (tickerFromPath) setTicker(tickerFromPath);
  }, [pathname]);

  useEffect(() => {
    if (!ticker) return;

    const fetchHistory = async () => {
      const data = await getStockHistory(ticker, range);
      console.log(`Yahoo historical result (${range}):`, data);

      setChartData(data); // No need for extra formatting since data is already structured correctly
    };

    fetchHistory();
  }, [ticker, range]); // Watch both ticker AND range!

  if (!ticker) {
    return <div>Loading...</div>;
  }

  return (
    <Card className="bg-card dark:bg-backround border">
      <CardHeader>
        <CardTitle className="">Stock Price: Line Graph</CardTitle>
        <CardDescription className="">
          Range: {RANGES.find(r => r.value === range)?.label}
        </CardDescription>
      </CardHeader>
      <CardContent>
      {chartData.length > 0 ? (
        <ChartContainer config={chartConfig}>
          <LineChart
            width={600}
            height={300}
            data={chartData}
            margin={{ left: 12, right: 12 }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => {
                const date = new Date(value);
                return range === "5y"
                  ? `${date.getFullYear()}`
                  : range === "1y"
                  ? `${date.getMonth() + 1}/${date.getFullYear().toString().slice(2)}`
                  : `${date.getMonth() + 1}/${date.getDate()}`;
              }}
              tick={{ fill: "white" }} // Set X-axis text color to white
            />
            <YAxis
              domain={[
                (dataMin: number) => Math.floor(dataMin * 0.95),
                (dataMax: number) => Math.ceil(dataMax * 1.05),
              ]}
              tickFormatter={(value) => `$${value.toFixed(2)}`}
              tick={{ fill: "white" }} // Set Y-axis text color to white
            />
            <Tooltip content={<ChartTooltipContent hideLabel />} />
            <Line
              dataKey="close"
              type="monotone"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
        ) : (
          <div className="h-[300px] flex items-center justify-center text-muted-foreground text-lg">
            No data available
          </div>
        )}

        {/* Range Picker */}
        <div className="flex gap-2 mt-4 float-right">
          {RANGES.map((r) => (
            <button
              key={r.value}
              onClick={() => setRange(r.value)}
              className={`px-3 py-1 rounded-md border font-semibold ${
                range === r.value ? "bg-primary text-black" : "bg-muted text-black"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex-col items-start gap-2 text-sm">
        <div className="leading-none text-muted-foreground">
        {chartData.length > 0 ? ("Showing stock data for selected period") : ("No data available")}
        </div>
      </CardFooter>
    </Card>
  )};
