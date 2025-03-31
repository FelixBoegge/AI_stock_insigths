"use client";

import { ChatbotProvider, useChatbot } from "@/providers/chatbot-provider";
import { ChatButton } from "./chat-button";
import { FullScreenChat } from "./full-screen-chat";
import { ChatWindow } from "./chat-window";
import { cn } from "@/lib/utils";

function ChatbotInternal() {
  const { isOpen, isExpanded } = useChatbot();

  return (
    <>
      {/* Show either the full screen chat or the popup/button */}
      {isExpanded ? (
        <FullScreenChat />
      ) : (
        <div
          className={cn(
            "fixed bottom-5 z-50",
            isOpen
              ? "left-1/2 -translate-x-1/2 md:left-auto md:right-5 md:-translate-x-0"
              : "right-5",
          )}
        >
          {isOpen ? <ChatWindow /> : <ChatButton />}
        </div>
      )}
    </>
  );
}

export function Chatbot() {
  return (
    <ChatbotProvider>
      <ChatbotInternal />
    </ChatbotProvider>
  );
}
