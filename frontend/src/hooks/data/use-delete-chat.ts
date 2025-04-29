import { deleteChatById } from "@/api/mutations/chat";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeleteChatSession() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string>({
    mutationFn: (sessionId: string) => deleteChatById(sessionId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["chatSessions"] });
    },
  });
}
