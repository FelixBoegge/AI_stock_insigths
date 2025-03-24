"use client";

// Landing page, restricted chat with default prompts

import {
  Chat,
  ChatContainer,
  ChatForm,
  ChatMessages,
} from "@/components/ui/chat";
import { MessageInput } from "@/components/ui/message-input";
import { MessageList } from "@/components/ui/message-list";
import { PromptSuggestions } from "@/components/ui/prompt-suggestions";

import { useChat } from "@ai-sdk/react";

export default function Home() {
  const { messages, input, handleInputChange, handleSubmit, stop } = useChat({
    // change to whatever backend endpoint for chat is
    api: "http://localhost:8000/chat",
    streamProtocol: "text",
  });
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
        {isEmpty && (
          <PromptSuggestions
            label="Get started with some examples"
            append={append}
            suggestions={[
              "What is the current stock price of Apple?",
              "Tell me about the latest market trends.",
              "How is Tesla performing today?",
            ]}
          />
        )}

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