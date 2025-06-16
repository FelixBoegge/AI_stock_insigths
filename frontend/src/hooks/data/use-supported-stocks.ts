import { fetchSupportedStocks } from "@/api/fetchers/stock";
import { useQuery } from "@tanstack/react-query";

export function useSupportedStocks() {
    return useQuery({
        queryKey: ["supportedStocks"],
        queryFn: () => fetchSupportedStocks(),
    });
}