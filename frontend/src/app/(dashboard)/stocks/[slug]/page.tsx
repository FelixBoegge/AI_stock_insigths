import StocksGraph from "@/components/ui/stocks-graph";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import api from "@/api/axios";
import { notFound } from "next/navigation";
import { CompanyInfo, NewsType } from "@/types/entites";
import { StringLiteralUnion } from "shiki";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"



export default async function StockOverviewPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = await params;
  let stock: CompanyInfo;
  let news: NewsType[];

  try {
    const response = await api.get(`/companies/${slug}`);
    const res2 = await api.get(`/companies/${slug}/news`);
    
    news = res2.data;
    stock = response.data;
  } catch (err) {
    
    notFound();
  }

  if (!stock || Object.keys(stock).length === 0) {
    notFound();
  }

  interface CompanyInfo {
    regularMarketChange?: number;
    regularMarketChangePercent?: number;
    open?: number;
    previousClose?: number;
    longBusinessSummary?: string;
    symbol?: string;
    displayName?: string;
    fiftyDayAverage?: number;
    twoHundredDayAverage?: number;
    bid?: number;
    ask?: number;
    dayRange?: number;
    fiftyTwoWeekRange?: string;
    volume?: number;
    averageVolume?: number;
    marketCap?: number;
    trailingPE?: number;
    trailingEps?: number;
    dividendRate?: number;
    dividendYield?: number;
    exDividendDate?: string;
    lastSplitFactor?: string;
    beta?: number;
    earningsDate?: string;
    oneYearTargetEstimate?: number;
  }

  {
    /* Trend determination based on 200 day average*/
  }
  const trend =
    (stock.open ?? 0) > (stock.twoHundredDayAverage ?? 0)
      ? "Uptrend"
      : "Downtrend";

  const trendDetermination = (trend: string) => {
    if (trend === "Uptrend") {
      return <div className="inline-block w-0 h-0 border-solid border-t-0 border-r-[12px] border-l-[12px] border-b-[12px] border-l-transparent border-r-transparent border-b-[hsl(var(--primary))]"></div>;
    } else if (trend === "Downtrend") {
      return <div className="inline-block w-0 h-0 border-solid border-b-0 border-r-[12px] border-l-[12px] border-t-[12px] border-l-transparent border-r-transparent border-t-red-500"></div>;
    } else {
      return "Undetermined";
    }
  };

  return (
    <div className="space-y-6 p-6">
      {/* Container to make items side by side */}
      <div className="flex flex-col gap-12 lg:flex-row">
        {/* Container for left side items */}
        <div className="flex w-1/2 flex-col gap-6 lg:flex-grow">
          {/* Display searched stock name */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-baseline gap-4">
            
              <div className="text-5xl font-bold text-black dark:text-primary">
                {stock.symbol}{" "}
              </div>
              <div className="text-2xl">{stock.displayName}</div>
            </div>
            <div className="flex items-center justify-between text-2xl">
            
            {/* <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              className="size-10 float-right stroke-primary"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941"
              />
            </svg> */}
            {/* <svg xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              strokeWidth={2} 
              className="size-10 float-right stroke-red-400">
              <path strokeLinecap="round" 
                strokeLinejoin="round" 
                d="M2.25 6 9 12.75l4.286-4.286a11.948 11.948 0 0 1 4.306 6.43l.776 2.898m0 0 3.182-5.511m-3.182 5.51-5.511-3.181" 
              />
            </svg> */}
          </div>
          </div>
          
  
            {/* Stock stat cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-2">
              <div className="min-w-[200px] flex-1">
              <Card className="flex h-full  items-center justify-between px-4 py-2">
                <div className="font-semibold dark:text-primary text-xl">
                Stock Price
                </div>
                <div className="text-2xl">{typeof stock.open === "number" ? "$" + (stock.open.toFixed(2)) : "N/A"}</div>
              </Card>
              </div>

              <div className="min-w-[200px] flex-1">
              <Card className="flex h-full items-center justify-between px-4 py-2">
                <div className="font-semibold dark:text-primary text-xl">
                Previous Close
                </div>
                <div className="text-2xl">{typeof stock.previousClose === "number" ? "$" + (stock.previousClose.toFixed(2)) : "N/A"}</div>
              </Card>
              </div>

              <div className="min-w-[200px] flex-1">
              <Card className="flex h-full items-center justify-between px-4 py-2">
                <div className="font-semibold dark:text-primary text-xl">
                Daily Change
                </div>
                <div className="text-2xl">{typeof stock.regularMarketChange === "number" ? "$" + (stock.regularMarketChange.toFixed(2)) : "N/A"}</div>
              </Card>
              </div>

              <div className="min-w-[200px] flex-1">
              <Card className="flex h-full items-center justify-between px-4 py-2">
                <div className="font-semibold dark:text-primary text-xl">
                Daily Change %
                </div>
                <div className="text-2xl">
                {typeof stock.regularMarketChangePercent === "number" ? (stock.regularMarketChangePercent.toFixed(2) + "%") : "N/A"}
                </div>
              </Card>
              </div>
            </div>

            <Card className="p-4">
              <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-lg">
                <div>
                <span>Open:</span> <span className="font-bold">{typeof stock.open === "number" ? stock.open.toFixed(2) : "N/A"}</span>
                </div>
                <div>
                <span>Bid:</span> <span className="font-bold">{typeof stock.bid === "number" ? stock.bid.toFixed(2) : "N/A"}</span>
                </div>
                <div>
                <span>Ask:</span> <span className="font-bold">{typeof stock.ask === "number" ? stock.ask.toFixed(2) : "N/A"}</span>
                </div>
                <div>
                <span>Previous Close:</span> <span className="font-bold">{typeof stock.previousClose === "number" ? stock.previousClose.toFixed(2) : "N/A"}</span>
                </div>
                <div>
                <span>Days Range:</span> <span className="font-bold">{typeof stock.dayRange === "number" ? stock.dayRange.toFixed(2) : "N/A"}</span>
                </div>
                <div>
                <span>52 Week Range:</span> <span className="font-bold">{stock.fiftyTwoWeekRange ?? "N/A"}</span>
                </div>
                <div>
                <span>Volume:</span> <span className="font-bold">{typeof stock.volume === "number" ? stock.volume.toFixed(2) : "N/A"}</span>
                </div>
                <div>
                <span>Avg Volume:</span> <span className="font-bold">{typeof stock.averageVolume === "number" ? stock.averageVolume.toFixed(2) : "N/A"}</span>
                </div>
                <div>
                <span>Market Cap:</span> <span className="font-bold">{typeof stock.marketCap === "number" ? stock.marketCap.toFixed(2) : "N/A"}</span>
                </div>
                <div>
                <span>PE Ratio:</span> <span className="font-bold">{typeof stock.trailingPE === "number" ? stock.trailingPE.toFixed(2) : "N/A"}</span>
                </div>
                <div>
                <span>EPS:</span> <span className="font-bold">{typeof stock.trailingEps === "number" ? stock.trailingEps.toFixed(2) : "N/A"}</span>
                </div>
                <div>
                <span>Dividend:</span> <span className="font-bold">{typeof stock.dividendRate === "number" ? stock.dividendRate.toFixed(2) : "N/A"}</span>
                </div>
                <div>
                <span>Dividend Yield:</span> <span className="font-bold">{typeof stock.dividendYield === "number" ? stock.dividendYield.toFixed(2) : "N/A"}</span>
                </div>
                <div>
                <span>Ex Dividend Date:</span> <span className="font-bold">{stock.exDividendDate ?? "N/A"}</span>
                </div>
                <div>
                <span>Last Split Factor:</span> <span className="font-bold">{stock.lastSplitFactor ?? "N/A"}</span>
                </div>
                <div>
                <span>Beta:</span> <span className="font-bold">{typeof stock.beta === "number" ? stock.beta.toFixed(2) : "N/A"}</span>
                </div>
                <div>
                <span>Earnings Date:</span> <span className="font-bold">{stock.earningsDate ?? "N/A"}</span>
                </div>
              <div>
                <span>1 Year Target Estimate:</span> <span className="font-bold">{stock.oneYearTargetEstimate?.toFixed(2) ?? "N/A"}</span>
              </div> 
              </div>
            </Card>
        </div>

        <div className="flex flex-col gap-4">
  
        {/* Stocks Graph Card */}
        <div className="w-full">
          <div className="p-0.1 self-start rounded-2xl bg-white shadow-md">
            <StocksGraph />
          </div>
        </div>
        
        {/* AI Insights card */}
      <div className="overflow-hidden rounded-2xl ring-1 ring-[hsl(var(--primary))]">
            <Card className="flex items-center p-4">
              <div className="text-black font-semibold dark:text-[hsl(var(--primary))] dark:font-normal text-2xl pr-8">
              AI Insights
              </div>
              <div className="flex-1">
              <table className="w-full table-auto border-separate border-spacing-x-8 text-center">
                <thead>
                <tr>
                  <th>Predicted Trend</th>
                  <th>Sentiment Summary</th>
                  <th>Volatility Score</th>
                </tr>
                </thead>
                <tbody>
                <tr>
                  <td>{trendDetermination(trend)}</td>
                  <td>TBD</td>
                  <td>TBD</td>
                </tr>
                </tbody>
              </table>
              </div>
            </Card>
          </div>
      </div>

      </div>
      
  
      {/* Long Business Summary */}
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="item-1">
          <AccordionTrigger className="text-2xl hover:text-primary">
            Long Business Summary
          </AccordionTrigger>
          <AccordionContent>
            <div className="text-1xl">{stock.longBusinessSummary}</div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
  
      {/* News Section */}
      <div className="w-full rounded-md border-2 p-4">
        <div>
          <p className="mb-3 text-center text-3xl">News</p>
          <ScrollArea className="h-[300px] w-full divide-y-2">
              <div className="divide-y-2">
                {news.length > 0 ? (
                  news.map((newsItem) => (
                    <div key={newsItem.id} className="py-5 flex items-start gap-4">
                      <div className="flex-1">
                        <Link
                          href={newsItem.content?.clickThroughUrl?.url ?? ""}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mb-3 text-2xl hover:text-primary dark:hover:text-primary"
                        >
                          {newsItem.content?.title}
                        </Link>
                        <p className="text-foreground/50">
                          {newsItem.content?.summary}
                        </p>
                      </div>
                      <img
                        src={newsItem.content?.thumbnail?.originalUrl}
                        alt="News Thumbnail"
                        className="rounded-md object-cover"
                        style={{ width: "150px", height: "100px" }}
                      />
                    </div>
                  ))
                ) : (
                  <div className="h-[300px] flex items-center justify-center text-muted-foreground text-lg">
                    No news items found
                  </div>
                )}
              </div>
            </ScrollArea>


            {/* <ScrollArea className="h-[300px] w-full divide-y-2">
              <div className="divide-y-2">
                {news.map((newsItem) => (
                  <div key={newsItem.id} className="py-5 flex items-start gap-4">
                    <div className="flex-1">
                    <Link
                      href={newsItem.content?.clickThroughUrl?.url ?? ""}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mb-3 text-2xl hover:text-primary dark:hover:text-primary"
                    >
                      {newsItem.content?.title}
                    </Link>
                    <p className="text-foreground/50">
                      {newsItem.content?.summary}
                    </p>
                    </div>
                    <img
                    src={newsItem.content?.thumbnail?.originalUrl}
                    alt="News Thumbnail"
                    className="rounded-md object-cover"
                    style={{ width: "150px", height: "100px" }}
                    />
                  </div>
                ))}
              </div>
            </ScrollArea> */}
        </div>
      </div>
  
      {/* Raw Stock JSON (for debugging or inspection) */}
       {/* <div>{JSON.stringify(stock)}</div>   */}
      {/* <div>{JSON.stringify(news[0])}</div> */}
    </div>
  )};


