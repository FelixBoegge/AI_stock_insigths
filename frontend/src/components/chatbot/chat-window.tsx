"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Bot, ChevronLeft, Expand, Loader2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChatContainer, ChatForm, ChatMessages } from "@/components/ui/chat";
import { MessageList } from "@/components/ui/message-list";
import { MessageInput } from "@/components/ui/message-input";
import { slideAnimation } from "@/lib/animations";
import { useChatbot } from "@/providers/chatbot-provider";
import { ChatHistory } from "./chat-history";
import LoadingChats from "./loding-chats";
import { ProfileSelector } from "../profiles/profile-selector";

export function ChatWindow() {
  const {
    setIsOpen,
    setIsExpanded,
    showHistory,
    setShowHistory,
    messages,
    input,
    handleInputChange,
    handleSubmit,
    stop,
    isTyping,
    isEmpty,
    isLoadingChat,
  } = useChatbot();

  const handleProfileSelect = (profileId: string) => {
    console.log("Selected profile:", profileId);
  };

  return (
    <motion.div
      key="chat-window"
      initial={slideAnimation.initial}
      animate={slideAnimation.animate}
      exit={slideAnimation.exit}
      className="flex h-[600px] w-[95dvw] flex-col overflow-hidden rounded-lg border bg-card shadow-lg md:w-[500px]"
    >
      <div className="flex items-center justify-between border-b bg-secondary px-3 py-2">
        <div className="flex items-center gap-2 text-primary-foreground">
          <div className="rounded-full bg-primary p-2 shadow-md">
            <Bot className="size-5 text-primary-foreground" />
          </div>
          <h2 className="text-xl font-semibold">Chat With Aisina</h2>
        </div>

        <div className="flex gap-1">
          <Button
            size="icon"
            onClick={() => setIsExpanded(true)}
            className="hidden md:flex"
          >
            <Expand className="h-5 w-5" />
          </Button>
          <Button size="icon" onClick={() => setIsOpen(false)}>
            <X className="h-5 w-5" />
          </Button>
        </div>
      </div>

      <div className="relative flex-1 overflow-hidden">
        {/* Chat history sidebar */}
        <AnimatePresence mode="wait" initial={false}>
          {showHistory && <ChatHistory />}
        </AnimatePresence>

        {/* Main chat area */}
        <div className="relative h-full p-4">
          <Button
            size="icon"
            onClick={() => setShowHistory(!showHistory)}
            className="absolute left-3 top-3 z-20 rounded-full"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>

          <ChatContainer className="flex h-full flex-col gap-0">
            <div className="flex-grow overflow-y-scroll">
              {!isLoadingChat && !isEmpty ? (
                <ChatMessages messages={messages}>
                  <MessageList messages={messages} isTyping={isTyping} />
                </ChatMessages>
              ) : null}
              <LoadingChats isLoading={isLoadingChat} />
            </div>

            <ChatForm
              className="w-full"
              isPending={isTyping}
              handleSubmit={handleSubmit}
            >
              {() => (
                <MessageInput
                  value={input}
                  onChange={handleInputChange}
                  stop={stop}
                  allowAttachments={false}
                  isGenerating={isTyping}
                >
                  <ProfileSelector onProfileSelect={handleProfileSelect} />
                </MessageInput>
              )}
            </ChatForm>
          </ChatContainer>
        </div>
      </div>
    </motion.div>
  );
}
