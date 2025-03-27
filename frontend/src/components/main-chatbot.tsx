"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  ChevronLeft,
  Expand,
  X,
  MinusSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChatContainer, ChatForm, ChatMessages } from "./ui/chat";
import { useChat } from "@ai-sdk/react";
import { MessageList } from "./ui/message-list";
import { MessageInput } from "./ui/message-input";
import { cn } from "@/lib/utils";

export function MainChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const { messages, input, handleInputChange, handleSubmit, stop } = useChat();
  const lastMessage = messages.at(-1);
  const isEmpty = messages.length === 0;
  const isTyping = lastMessage?.role === "user";

  const slideAnimation = {
    initial: { opacity: 0, scale: 0.95, y: 20 },
    animate: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      y: 20,
      transition: {
        duration: 0.2,
        ease: "easeOut",
      },
    },
  };

  const historyAnimation = {
    initial: { x: -300, opacity: 0 },
    animate: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
      },
    },
    exit: {
      x: -300,
      opacity: 0,
      transition: {
        duration: 0.3,
        ease: [0.4, 0, 0.2, 1], // Smooth easing function
      },
    },
  };

  return (
    <>
      {/* Full page chat */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: {
                type: "spring",
                stiffness: 300,
                damping: 30,
              },
            }}
            exit={{
              opacity: 0,
              y: 20,
              transition: {
                duration: 0.2,
                ease: "easeOut",
              },
            }}
            className="fixed inset-0 z-50 bg-background p-4"
          >
            <div className="mx-auto flex h-full max-w-6xl flex-col">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-semibold">Chat With Aisina</h2>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsExpanded(false)}
                  >
                    <MinusSquare className="h-5 w-5" />
                  </Button>
                  <Button
                    variant="ghost"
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
              <div className="flex h-[calc(100vh-8rem)] gap-4">
                {/* Permanent chat history sidebar in full screen */}
                <div className="w-80 overflow-y-auto rounded-lg border bg-card p-4">
                  <h3 className="mb-4 font-semibold">Previous Conversations</h3>
                  <div className="space-y-4">
                    {/* Example history items - replace with actual history */}
                    {[1, 2, 3].map((item) => (
                      <div
                        key={item}
                        className="cursor-pointer rounded-lg bg-muted p-3 transition-colors hover:bg-muted/80"
                      >
                        <div className="font-medium">Conversation {item}</div>
                        <div className="text-sm text-muted-foreground">
                          {new Date().toLocaleDateString()}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Main chat area */}
                <div className="flex-1 overflow-hidden rounded-lg border bg-card">
                  <div className="h-full p-4">
                    <ChatContainer className="flex h-full flex-col gap-0">
                      <div className="flex-grow overflow-y-scroll">
                        {!isEmpty ? (
                          <ChatMessages messages={messages}>
                            <MessageList
                              messages={messages}
                              isTyping={isTyping}
                            />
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
        )}
      </AnimatePresence>

      {/* Floating chat button and popup */}
      <AnimatePresence>
        {!isExpanded && (
          <div
            className={cn(
              "fixed bottom-5 z-50",
              isOpen
                ? "left-1/2 -translate-x-1/2 md:left-auto md:right-5 md:-translate-x-0"
                : "right-5",
            )}
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="chat-window"
                  initial={slideAnimation.initial}
                  animate={slideAnimation.animate}
                  exit={slideAnimation.exit}
                  className="flex h-[600px] w-[95dvw] flex-col overflow-hidden rounded-lg border bg-background shadow-lg md:w-[500px]"
                >
                  <div className="flex items-center justify-between border-b bg-secondary px-3 py-2">
                    <span className="font-semibold">Chat With Aisina</span>

                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setIsExpanded(true)}
                        className="hidden hover:bg-muted md:flex"
                      >
                        <Expand className="h-5 w-5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setIsOpen(false)}
                        className="hover:bg-muted"
                      >
                        <X className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>

                  <div className="relative flex-1 overflow-hidden">
                    {/* Chat history sidebar */}
                    <AnimatePresence mode="wait" initial={false}>
                      {showHistory && (
                        <motion.div
                          key="history-sidebar"
                          variants={historyAnimation}
                          initial="initial"
                          animate="animate"
                          exit="exit"
                          className="absolute inset-0 z-50 overflow-y-auto border-r bg-background p-4"
                        >
                          <div className="mb-4 flex items-center justify-between">
                            <h3 className="font-semibold">Chat History</h3>
                            <Button
                              size="icon"
                              onClick={() => setShowHistory(!showHistory)}
                              className="rounded-full"
                            >
                              <ChevronLeft className="h-5 w-5 rotate-180" />
                            </Button>
                          </div>
                          <div className="space-y-4">
                            {[1, 2, 3].map((item) => (
                              <div
                                key={item}
                                className="cursor-pointer rounded-lg bg-muted p-3 transition-colors hover:bg-muted/80"
                              >
                                <div className="font-medium">
                                  Conversation {item}
                                </div>
                                <div className="text-sm text-muted-foreground">
                                  {new Date().toLocaleDateString()}
                                </div>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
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
                          {!isEmpty ? (
                            <ChatMessages messages={messages}>
                              <MessageList
                                messages={messages}
                                isTyping={isTyping}
                              />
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
                </motion.div>
              ) : (
                <motion.button
                  key="chat-button"
                  initial={slideAnimation.initial}
                  animate={slideAnimation.animate}
                  exit={slideAnimation.exit}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-primary shadow-lg hover:bg-primary/90"
                  onClick={() => setIsOpen(true)}
                >
                  <MessageCircle className="h-6 w-6 text-primary-foreground" />
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
