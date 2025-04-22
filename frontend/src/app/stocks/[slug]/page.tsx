"use client";

import { useState } from "react";
import StocksGraph from "@/components/ui/stocks-graph";
import SearchBar from "@/components/ui/search-bar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"

export default function StockOverviewPage({ params }: { params: { slug: string } }) {
  const [inputValue, setInputValue] = useState("Apple");
  const [searchTerm, setSearchTerm] = useState("Apple"); 
  
  const { slug } = params;


  const handleSearch = () => {
    setSearchTerm(inputValue);
  };


  return (
    <div className="p-6">
      {/* Top Left: SearchBar and Button */}
      <div className="flex items-center gap-4 mb-10">
        <SearchBar value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
        <Button onClick={handleSearch}>Search</Button>
      </div>

    {/* Container to make items side by side*/}
      <div className="gap-12 flex">

        {/* Container for left side items */}
        <div className="w-1/2">

            {/* Display searched stock name */}
            <div className="flex items-baseline gap-2">
              <div className="text-5xl font-bold mb-8 text-primary">{slug} </div> 
              <div className="text-2xl ml-5">Apple inc.</div>
            </div>

            <div className="mb-8">
              <Collapsible>
                <CollapsibleTrigger><button className="ring-1 ring-[hsl(var(--primary))] rounded-2xl overflow-hidden px-6 py-2">Show Company Info</button></CollapsibleTrigger>
                <CollapsibleContent>
                  Yes. Free to use for personal and commercial projects. No attribution
                  required.
                </CollapsibleContent>
              </Collapsible>
            </div>

            <div className="flex items-center gap-12">

              {/* Display stock price */}
                  <div className="w-1/3 mb-10">
                      <Card>
                          <CardHeader>
                          <CardTitle>Stock Price</CardTitle>
                          </CardHeader>
                          <CardContent className="text-2xl">£202.52</CardContent>
                      </Card>
                  </div>

              {/* Display daily change percentage */}
              <div className="w-1/3 mb-10">
                      <Card>
                          <CardHeader>
                          <CardTitle>Daily Change</CardTitle>
                          </CardHeader>
                          <CardContent className="text-2xl">2.21%</CardContent>
                      </Card>
                  </div>

              {/* Display after hours price */}
              <div className="w-1/3 mb-10">
                      <Card>
                          <CardHeader>
                          <CardTitle>After Hours</CardTitle>
                          </CardHeader>
                          <CardContent className="text-2xl">£202.02</CardContent>
                      </Card>
                  </div>
              </div>

            {/* AI Insights card */}
            <div className="ring-1 ring-[hsl(var(--primary))] rounded-2xl overflow-hidden">
                      <Card>
                          <CardHeader>
                          <CardTitle className="text-center text-[hsl(var(--primary))]">AI Insights</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="flex items-center">
                              <table className="table-auto w-full  text-center border-separate border-spacing-x-8">
                                <tr>
                                  <th>Predicted Trend</th>
                                  <th>Sentiment Summary</th>
                                  <th>Volatility Score</th>
                                </tr>
                                <tr>
                                  <td>↑</td>
                                  <td>Average</td>
                                  <td>9</td>
                                </tr>
                              </table>
                            </div>
                          </CardContent>
                      </Card>
                  </div>

            </div>

            {/* Stocks Graph Card */}
            <div className="w-1/2">
            <div className="rounded-2xl shadow-md p-0.1 bg-white self-start">
                <StocksGraph />
            </div>
            </div>

            <div className="w-[280px] rounded-md border-2 p-4">
              <div>
                <div>
                  <p className="text-center text-2xl mb-3">News</p>
                    <ScrollArea className="h-[300px] w-full">
                    News <br></br>
                    Apple sells a lot of shares
                    <Separator className="border-2 mb-3 mt-3"/>
                    News <br></br>
                    Apple sells a lot of shares
                    <Separator className="border-2 mb-3 mt-3"/>
                    News <br></br>
                    Apple sells a lot of shares
                    <Separator className="border-2 mb-3 mt-3"/>
                    News <br></br>
                    Apple sells a lot of shares
                    <Separator className="border-2 mb-3 mt-3"/>
                    News <br></br>
                    Apple sells a lot of shares
                    <Separator className="border-2 mb-3 mt-3"/>
                    News <br></br>
                    Apple sells a lot of shares
                    <Separator className="border-2 mb-3 mt-3"/>
                    News <br></br>
                    Apple sells a lot of shares
                    <Separator className="border-2 mb-3 mt-3"/>
                    </ScrollArea>
                  </div>
                </div>
            </div>
        </div>
    </div>
  );
}





// className="ring-1 ring-[hsl(var(--primary))] rounded-2xl"

// const StockOverviewPage = () => {
//     return (
//         <><div className="stock-insights-search">
//             <SearchBar></SearchBar> 
//             <Button></Button>
//         </div><div>
//                 <StocksGraph></StocksGraph>
//             </div></>
//     )
// }

// export default StockOverviewPage;

  


// import { useState, useEffect } from "react";

// interface StockData {
//     symbol: string;
//     name: string;
//     price: number;
//     marketCap: number;
//     peRatio: number;
//     dividendYield: number;
// }
// const StockOverviewPage = () => {
// 
//     const [stockData, setStockData] = useState<StockData | null>(null);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState<string | null>(null);

//     useEffect(() => {
//         const fetchStockData = async () => {
//             try {
//                 const response = await fetch("/api/stock?symbol=AAPL"); // Replace with dynamic symbol if needed
//                 if (!response.ok) {
//                     throw new Error("Failed to fetch stock data");
//                 }
//                 const data: StockData = await response.json();
//                 setStockData(data);
//             } catch (err: any) {
//                 setError(err.message);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchStockData();
//     }, []);

//     if (loading) return <p>Loading...</p>;
//     if (error) return <p>Error: {error}</p>;

//     return (
//         <div>
//             <h1>Stock Overview</h1>
//             {stockData && (
//                 <div>
//                     <h2>{stockData.name} ({stockData.symbol})</h2>
//                     <p>Price: ${stockData.price.toFixed(2)}</p>
//                     <p>Market Cap: ${stockData.marketCap.toLocaleString()}</p>
//                     <p>P/E Ratio: {stockData.peRatio.toFixed(2)}</p>
//                     <p>Dividend Yield: {stockData.dividendYield.toFixed(2)}%</p>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default StockOverviewPage;