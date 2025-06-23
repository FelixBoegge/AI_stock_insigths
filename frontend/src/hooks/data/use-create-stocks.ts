import { useMutation, useQueryClient } from "@tanstack/react-query";
import { stockFormSchema } from "@/schemas";
import { StockObjType } from "@/types/entities";
import { z } from "zod";
import { createStock } from "@/api/mutations/stocks";

export function useCreateStock() {
  const queryClient = useQueryClient();
  return useMutation<
    StockObjType,
    Error,
    { userId: string; form: z.infer<typeof stockFormSchema> }
    >({
        mutationFn: ({ userId, form }) => createStock(userId, form),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["userStocks"],
            });
        },
    });
}
