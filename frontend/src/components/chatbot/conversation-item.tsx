"use client";
import { Trash2 } from "lucide-react";
import React from "react";
import { Button } from "../ui/button";
import { useChatbot } from "@/providers/chatbot-provider";
import { useDeleteChatSession } from "@/hooks/data/use-delete-chat";

type ConversationItemProps = Readonly<{
  id: string;
  title: string;
  date: string;
}>;

export function ConversationItem({ id, title, date }: ConversationItemProps) {
  const { changeSession, messages, setShowHistory } = useChatbot();
  const { mutate: deleteSession, isError } = useDeleteChatSession();

  const friendlyDate = new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  return (
    <div
      key={id}
      className="group relative flex cursor-pointer items-center justify-between rounded-lg bg-muted p-3 transition-colors hover:bg-muted/80"
    >
      <div
        onClick={() => {
          setShowHistory(false);
          changeSession(id);
        }}
      >
        <div className="font-medium">{title}</div>
        <div className="text-sm text-muted-foreground">{friendlyDate}</div>
      </div>
      <Button
        variant={"ghost"}
        className="absolute right-3 top-1/2 z-40 -translate-y-1/2 p-2 opacity-0 transition-all hover:bg-background/10 group-hover:opacity-100"
        onClick={() => deleteSession(id)}
      >
        <Trash2 className="size-5 text-destructive" />
      </Button>
    </div>
  );
}
