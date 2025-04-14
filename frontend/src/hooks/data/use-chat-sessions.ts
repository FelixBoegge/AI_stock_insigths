import { fetchChatSessions } from "@/api/fetchers/chat";
import { useQuery } from "@tanstack/react-query";

export function useChatSessions(userId: string) {
  return useQuery({
    queryKey: ["chatSessions"],
    queryFn: () => fetchChatSessions(userId),
    enabled: !!userId,
  });
}
