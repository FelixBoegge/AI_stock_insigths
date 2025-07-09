import { deleteCurrentUser } from "@/api/mutations/settings";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeleteUser() {
  const queryClient = useQueryClient();
  return useMutation<void, Error, void>({
    mutationFn: () => deleteCurrentUser(),
    onSuccess: () => {
    //   
    },
  });
}
