"use client";
import {
  Chat,
  ChatContainer,
  ChatForm,
  ChatMessages,
} from "@/components/ui/chat";
import { MessageInput } from "@/components/ui/message-input";
import { MessageList } from "@/components/ui/message-list";

import { useChat } from "@ai-sdk/react";
import React from 'react'

export default function Home() {
  const {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    stop,
    data,
    append,
  } = useChat({ api: "/api/chat" });
// } = useChat({ api: "/api/chat" });
//   change api Path here or change route.ts at /api/chat
  const lastMessage = messages.at(-1);
  const isEmpty = messages.length === 0;
  const isTyping = lastMessage?.role === "user";

  return (
    <div className="min-h-dvh">
      <div className="container mx-auto p-4 text-center">
        <h1 className="mb-6 text-3xl font-bold">AISI Chat Demo</h1>
        <p className="text-lg text-muted-foreground">
          Click the chat button in the bottom right corner to start a
          conversation.
        </p>
      </div>

      <ChatContainer className="mx-auto max-w-[600px]">
        {!isEmpty ? (
          <ChatMessages messages={messages}>
            <MessageList messages={messages} isTyping={isTyping} />
          </ChatMessages>
        ) : null}

        <ChatForm
          className="mt-auto"
          isPending={isTyping}
          handleSubmit={handleSubmit}
        >
          {() => (
            <MessageInput
              value={input}
              onChange={handleInputChange}
              allowAttachments={false}
              stop={stop}
              isGenerating={isTyping}
            />
          )}
        </ChatForm>
      </ChatContainer>

      {/* <FloatingChat /> */}
    </div>
  );
}
