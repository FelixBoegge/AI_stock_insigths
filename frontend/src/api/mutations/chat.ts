import api from "../axios";

export async function deleteChatById(sessionId: string): Promise<void> {
  const response = await api.delete(`/chatbot/sessions/${sessionId}`);
  return response.data;
}
