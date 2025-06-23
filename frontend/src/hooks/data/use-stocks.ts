import { fetchUserStocks } from "@/api/fetchers/stock";
import { useQuery } from "@tanstack/react-query";

export function useStock(userId: string) {
  return useQuery({
    queryKey: ["userStocks", userId],
    queryFn: () => fetchUserStocks(userId),
    enabled: !!userId,
  });
}
