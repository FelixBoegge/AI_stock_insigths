"use client";
import { useState, useEffect } from "react";

interface StockData {
    symbol: string;
    name: string;
    price: number;
    marketCap: number;
    peRatio: number;
    dividendYield: number;
}

const StockOverviewPage = () => {
    const [stockData, setStockData] = useState<StockData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchStockData = async () => {
            try {
                const response = await fetch("/api/stock?symbol=AAPL"); // Replace with dynamic symbol if needed
                if (!response.ok) {
                    throw new Error("Failed to fetch stock data");
                }
                const data: StockData = await response.json();
                setStockData(data);
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchStockData();
    }, []);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <div>
            <h1>Stock Overview</h1>
            {stockData && (
                <div>
                    <h2>{stockData.name} ({stockData.symbol})</h2>
                    <p>Price: ${stockData.price.toFixed(2)}</p>
                    <p>Market Cap: ${stockData.marketCap.toLocaleString()}</p>
                    <p>P/E Ratio: {stockData.peRatio.toFixed(2)}</p>
                    <p>Dividend Yield: {stockData.dividendYield.toFixed(2)}%</p>
                </div>
            )}
        </div>
    );
};

export default StockOverviewPage;