"use client";

import { createContext, useContext, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { ChatRequestOptions, Message, UIMessage } from "ai";

// Define types for our context
type ChatbotState = {
  isOpen: boolean;
  isExpanded: boolean;
  showHistory: boolean;
  messages: UIMessage[];
  input: string;
  isTyping: boolean;
  isEmpty: boolean;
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
};

// Create context with default values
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

  // Chat functionality from useChat hook
  const {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    stop,
    setMessages,
  } = useChat();

  // Derived state from useChat
  const lastMessage = messages.at(-1);
  const isEmpty = messages.length === 0;
  const isTyping = lastMessage?.role === "user";

  // Context value
  const value = {
    isOpen,
    isExpanded,
    showHistory,
    messages,
    input,
    isTyping,
    isEmpty,
    setMessages,
    setIsOpen,
    setIsExpanded,
    setShowHistory,
    handleInputChange,
    handleSubmit,
    stop,
  };

  return (
    <ChatbotContext.Provider value={value}>{children}</ChatbotContext.Provider>
  );
}

// Custom hook to use the chatbot context
export function useChatbot() {
  const context = useContext(ChatbotContext);

  if (context === undefined) {
    throw new Error("useChatbot must be used within a ChatbotProvider");
  }

  return context;
}
