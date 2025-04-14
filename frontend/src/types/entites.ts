export type ChatHistoryObjType = {
  session_id: string;
  messages: MessageObjType[];
};

export type MessageObjType = {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
};

export type ChatSessionObjType = {
  session_id: string;
  created_at: Date;
  updated_at: Date;
};
