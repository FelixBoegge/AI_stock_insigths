"use client";

import { motion } from "framer-motion";
import { ChevronLeft, Edit, SearchIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useChatbot } from "@/providers/chatbot-provider";
import { historyAnimation } from "@/lib/animations";
import { ConversationItem } from "./conversation-item";
import { Input } from "../ui/input";

const mockHistoryItems = [1, 2, 3, 5, 6, 7, 8, 9, 10].map((item) => ({
  id: item,
  title: `Conversation ${item}`,
  date: new Date().toLocaleDateString(),
}));

export function ChatHistory() {
  const { setShowHistory, showHistory } = useChatbot();

  return (
    <motion.div
      key="history-sidebar"
      variants={historyAnimation}
      initial="initial"
      animate="animate"
      exit="exit"
      className="absolute inset-0 z-50 flex flex-col gap-4 bg-card p-4"
    >
      <Button
        size="icon"
        onClick={() => setShowHistory(!showHistory)}
        className="absolute right-4 top-1/2 z-40 -translate-y-1/2 rounded-full"
      >
        <ChevronLeft className="h-5 w-5 rotate-180" />
      </Button>
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Chat History</h3>
        <Button
          variant={"ghost"}
          className="p-2 hover:bg-background/50 hover:text-foreground"
        >
          <Edit className="size-5" />
        </Button>
      </div>
      <div className="flex h-[90%] flex-col gap-4">
        <Input
          leftIcon={<SearchIcon className="h-5 w-5 text-muted" />}
          placeholder="Search..."
        />
        <div className="space-y-4 overflow-y-auto">
          {mockHistoryItems.map((item) => (
            <ConversationItem key={item.id} {...item} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
