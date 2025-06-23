import { ChatHistoryObjType, ChatSessionObjType } from "@/types/entities";
import api from "../axios";

export async function fetchChatHistory(
  sessionId: string,
): Promise<ChatHistoryObjType> {
  const response = await api.get(`/chatbot/sessions/${sessionId}/messages/`);
  return response.data;
}

export async function fetchChatSessions(
  userId: string,
): Promise<ChatSessionObjType[]> {
  const response = await api.get(`/chatbot/sessions/${userId}/`);
  return response.data;
}
