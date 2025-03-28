"use client";

import { motion } from "framer-motion";
import { Bot, Edit, MinusSquare, SearchIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChatContainer, ChatForm, ChatMessages } from "@/components/ui/chat";
import { MessageList } from "@/components/ui/message-list";
import { MessageInput } from "@/components/ui/message-input";
import { fullScreenAnimation } from "@/lib/animations";
import { useChatbot } from "@/providers/chatbot-provider";
import { ConversationItem } from "./conversation-item";
import { Input } from "../ui/input";

const mockHistoryItems = [1, 2, 3, 5, 6, 7, 8, 9, 10].map((item) => ({
  id: item,
  title: `Conversation ${item}`,
  date: new Date().toLocaleDateString(),
}));
export function FullScreenChat() {
  const {
    setIsExpanded,
    setIsOpen,
    messages,
    input,
    handleInputChange,
    handleSubmit,
    stop,
    isTyping,
    isEmpty,
  } = useChatbot();

  return (
    <motion.div
      initial={fullScreenAnimation.initial}
      animate={fullScreenAnimation.animate}
      exit={fullScreenAnimation.exit}
      className="fixed inset-0 z-50 bg-background p-4"
    >
      <div className="mx-auto flex h-full max-w-6xl flex-col">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="rounded-full bg-primary p-2">
              <Bot className="size-5 text-primary-foreground" />
            </div>
            <h2 className="text-xl font-semibold">Chat With Aisina</h2>
          </div>
          <div className="flex items-center gap-1">
            <Button size="icon" onClick={() => setIsExpanded(false)}>
              <MinusSquare className="h-5 w-5" />
            </Button>
            <Button
              size="icon"
              onClick={() => {
                setIsExpanded(false);
                setIsOpen(false);
              }}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>
        <div className="flex h-[calc(100vh-8rem)] rounded-lg border border-border bg-card">
          {/* Permanent chat history sidebar in full screen */}
          <div className="hidden w-80 gap-4 overflow-y-auto rounded-xl border-r bg-card p-4 md:flex md:flex-col">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Chat History</h3>
              <Button
                variant={"ghost"}
                className="p-2 hover:bg-background/50 hover:text-foreground"
              >
                <Edit className="size-5" />
              </Button>
            </div>
            <div className="flex h-[91%] flex-col gap-4">
              <Input
                leftIcon={<SearchIcon className="h-5 w-5 text-gray-400" />}
                placeholder="Search..."
              />
              <div className="flex-grow space-y-4 overflow-y-auto">
                {mockHistoryItems.map((item) => (
                  <ConversationItem key={item.id} {...item} />
                ))}
              </div>
            </div>
          </div>
          {/* Main chat area */}
          <div className="flex-1 overflow-hidden rounded-lg bg-card">
            <div className="h-full p-4">
              <ChatContainer className="flex h-full flex-col gap-0">
                <div className="flex-grow overflow-y-scroll">
                  {!isEmpty ? (
                    <ChatMessages messages={messages}>
                      <MessageList messages={messages} isTyping={isTyping} />
                    </ChatMessages>
                  ) : null}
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
                      allowAttachments={false}
                      stop={stop}
                      isGenerating={isTyping}
                    />
                  )}
                </ChatForm>
              </ChatContainer>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
