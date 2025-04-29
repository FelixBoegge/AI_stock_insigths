import { useQuery } from "@tanstack/react-query";
import { fetchChatHistory } from "@/api/fetchers/chat";

export function useChatHistory(sessionId: string) {
  return useQuery({
    queryKey: ["chatHistory", sessionId],
    queryFn: () => fetchChatHistory(sessionId),
    // Only run the query if we have a sessionId
    enabled: !!sessionId,
  });
}
