import { deleteStock } from "@/api/mutations/stocks";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeleteStock() {
  const queryClient = useQueryClient();
  return useMutation<void, Error, { userId: string; stockId: string }>({
    mutationFn: ({ userId, stockId }) => deleteStock(userId, stockId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["userStocks"],
      });
    },
  });
}
