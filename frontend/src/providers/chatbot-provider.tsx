"use client";

import { createContext, useContext, useState } from "react";
import { useChat, UseChatOptions } from "@ai-sdk/react";
import { ChatRequestOptions, Message, UIMessage } from "ai";
import { fetchChatHistory } from "@/api/fetchers/chat";
import { useSession } from "next-auth/react";

type ChatbotState = {
  isOpen: boolean;
  isExpanded: boolean;
  showHistory: boolean;
  messages: UIMessage[];
  input: string;
  isTyping: boolean;
  isEmpty: boolean;
  isLoadingChat: boolean;
  currentSessionId: string | null;
  setIsOpen: (value: boolean) => void;
  setIsExpanded: (value: boolean) => void;
  setShowHistory: (value: boolean) => void;
  setMessages: (
    messages: Message[] | ((messages: Message[]) => Message[]),
  ) => void;
  handleInputChange: (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>,
  ) => void;
  handleSubmit: (
    event?: {
      preventDefault?: () => void;
    },
    chatRequestOptions?: ChatRequestOptions,
  ) => void;
  stop: () => void;
  changeSession: (sessionId: string | null) => void;
    profileId: string;
    setProfileId: (profileId: string) => void;
};

const ChatbotContext = createContext<ChatbotState | undefined>(undefined);

export function ChatbotProvider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // UI state
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [isLoadingChat, setIsLoadingChat] = useState(false);

  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const { data } = useSession();
  const [profileId, setProfileId] = useState<string>("00000000-0000-0000-0000-000000000001");
  const userId = data?.user.id ?? "";
  const newChatConfig: UseChatOptions = {
    api: "http://localhost:8000/api/chatbot/query/",
    streamProtocol: "text",
    body: {
      user_id: userId,
      profile_id:  profileId,
    },
    id: "new-chat",
  };

  const existingChatConfig: UseChatOptions = currentSessionId
    ? {
        api: `http://localhost:8000/api/chatbot/query/${currentSessionId}/`,
        streamProtocol: "text",
        id: `session-${currentSessionId}`,
      }
    : newChatConfig;

  const {
    messages: newChatMessages,
    input: newChatInput,
    handleInputChange: handleNewChatInputChange,
    handleSubmit: handleNewChatSubmit,
    stop: stopNewChat,
    setMessages: setNewChatMessages,
  } = useChat(newChatConfig);

  const {
    messages: existingChatMessages,
    input: existingChatInput,
    handleInputChange: handleExistingChatInputChange,
    handleSubmit: handleExistingChatSubmit,
    stop: stopExistingChat,
    setMessages: setExistingChatMessages,
  } = useChat(existingChatConfig);

  const messages = currentSessionId ? existingChatMessages : newChatMessages;
  const input = currentSessionId ? existingChatInput : newChatInput;
  const handleInputChange = currentSessionId
    ? handleExistingChatInputChange
    : handleNewChatInputChange;
  const handleSubmit = currentSessionId
    ? handleExistingChatSubmit
    : handleNewChatSubmit;
  const stop = currentSessionId ? stopExistingChat : stopNewChat;
  const setMessages = currentSessionId
    ? setExistingChatMessages
    : setNewChatMessages;

  const changeSession = async (sessionId: string | null) => {
    setIsLoadingChat(true);

    try {
      if (sessionId) {
        const sessionMessages = await fetchChatHistory(sessionId);

        setCurrentSessionId(sessionId);

        setTimeout(() => {
          setExistingChatMessages(sessionMessages);
          setIsLoadingChat(false);
        }, 1000);
      } else {
        setCurrentSessionId(null);
        setNewChatMessages([]);
        setIsLoadingChat(false);
      }
    } catch (error) {
      console.error("Failed to fetch chat history:", error);
      if (sessionId) {
        setExistingChatMessages([]);
      } else {
        setNewChatMessages([]);
      }
      setIsLoadingChat(false);
    }
  };

  // Derived state
  const lastMessage = messages.at(-1);
  const isEmpty = messages.length === 0;

  const now = Date.now();
  const isTyping =
    lastMessage?.role === "user" &&
    lastMessage?.createdAt &&
    now - new Date(lastMessage.createdAt).getTime() < 60000;

  const value = {
    isOpen,
    isExpanded,
    showHistory,
    messages,
    input,
    isTyping: isTyping ?? false,
    isEmpty,
    isLoadingChat,
    currentSessionId,
    setMessages,
    setIsOpen,
    setIsExpanded,
    setShowHistory,
    handleInputChange,
    handleSubmit,
    stop,
    changeSession,
    profileId,
    setProfileId
  };

  return (
    <ChatbotContext.Provider value={value}>{children}</ChatbotContext.Provider>
  );
}

export function useChatbot() {
  const context = useContext(ChatbotContext);

  if (context === undefined) {
    throw new Error("useChatbot must be used within a ChatbotProvider");
  }

  return context;
}
