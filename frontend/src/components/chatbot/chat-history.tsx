"use client";

import { motion } from "framer-motion";
import { ChevronLeft, Edit, SearchIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useChatbot } from "@/providers/chatbot-provider";
import { historyAnimation } from "@/lib/animations";
import { ConversationItem } from "./conversation-item";
import { Input } from "../ui/input";
import { useChatSessions } from "@/hooks/data/use-chat-sessions";
import { Skeleton } from "../ui/skeleton";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { fetchChatHistory } from "@/api/fetchers/chat";
import { ChatSessionObjType } from "@/types/entities";

export function ChatHistory() {
  const { setShowHistory, showHistory, changeSession } = useChatbot();
  const { data } = useSession();
  const userId = data?.user.id ?? "";
  const [inputValue, setInputValue] = useState('');
  let words: string[] = [];

  const { data: sessions, isLoading, isError } = useChatSessions(userId);
  const [filteredSessions, setFilteredSessions] = useState<ChatSessionObjType[]>(sessions!);

  const filterSessions = async () => {
    if (words.length === 1 && words?.[0] === "") {
      setFilteredSessions(sessions!);
    } else {
      setFilteredSessions([]);
      for (const item of sessions!) {
        const sessionMessages = await fetchChatHistory(item.id);
        const entireText = sessionMessages.map(m => m.content).join(' ').toLowerCase();
        let keep = true;
        for (const word of words) {
          if (!entireText.includes(word.toLowerCase())) {
            keep = false;
          }
        }
        if (keep) {
          setFilteredSessions(prevSessions => [...prevSessions, item]);
        }
      }
    }
  }

  const renderChatSessions = () => {
    if (isLoading) {
      return (
        <div className="space-y-4 overflow-y-auto">
          {[...Array(1, 2, 3)].map((_, index) => (
            <Skeleton key={index + "Skel"} className="h-10" />
          ))}
        </div>
      );
    }
    if (filteredSessions && filteredSessions.length > 0) {
      console.log(filteredSessions);
      return (
        <div className="space-y-4 overflow-y-auto">
          {filteredSessions.map((item, index) => (
            <ConversationItem
              key={item.id}
              id={item.id}
              title={item.title}
              date={item.created_at.toString()}
            />
          ))}
        </div>
      );
    }
  };

  const handleKeyDown = async (event: React.KeyboardEvent<HTMLInputElement>) => {
  if (event.key === "Enter") {
    words = inputValue.split(" ");
    await filterSessions();
    console.log(filteredSessions);
  }
  }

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
          onClick={() => {
            changeSession(null);
            setShowHistory(false);
          }}
        >
          <Edit className="size-5" />
        </Button>
      </div>
      <div className="flex h-[90%] flex-col gap-4">
        <Input
          leftIcon={<SearchIcon className="h-5 w-5 text-muted" />}
          placeholder="Search..."
          onKeyDown={handleKeyDown}
          onChange={(e) => setInputValue(e.target.value)}
          disabled={sessions?.length === 0 || !sessions || isLoading}
        />
        {renderChatSessions()}
      </div>
    </motion.div>
  );
}
