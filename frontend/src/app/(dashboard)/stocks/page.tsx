import React from "react";
import { StockManager } from "@/components/stocks/stock-manager";

export default function Stocks() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="mb-2 text-2xl font-semibold">Favourite Stocks</h2>
        <p className="text-muted-foreground">
          Manage your favourite stocks
        </p>
      </div>

      <StockManager />
    </div>
  );
}
