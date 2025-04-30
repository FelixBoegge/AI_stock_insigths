import { ChatHistoryObjType, ChatSessionObjType } from "@/types/entites";
import api from "../axios";

export async function fetchChatHistory(
  sessionId: string,
): Promise<ChatHistoryObjType> {
  const response = await api.get(`/chatbot/sessions/${sessionId}/messages/`);
  return response.data;
}

export async function fetchChatSessions(
  userId: string,
): Promise<{ chat_sessions: ChatSessionObjType[] }> {
  const response = await api.get(`/chatbot/sessions/${userId}`);
  return response.data;
}
