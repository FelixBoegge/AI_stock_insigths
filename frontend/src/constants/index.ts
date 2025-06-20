import { fetchSupportedStocks } from "@/api/fetchers/stock";

// turn the supported stocks into a map of company names to company short_names
export const companyDomains : Record<string, string> = await fetchSupportedStocks()
.then((data) => {
    const domains: Record<string, string> = {};
    data.forEach((stock) => {
      if (stock.name && stock.symbol && !stock.symbol.includes('.')) {
        domains[stock.name] = stock.symbol;
      }
    });
    return domains;
  });
