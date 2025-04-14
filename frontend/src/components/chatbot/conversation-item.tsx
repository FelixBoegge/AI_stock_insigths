"use client";
import { Trash2 } from "lucide-react";
import React from "react";
import { Button } from "../ui/button";
import { useChatbot } from "@/providers/chatbot-provider";

type ConversationItemProps = Readonly<{
  id: string;
  title: string;
  date: string;
}>;

export function ConversationItem({ id, title, date }: ConversationItemProps) {
  const { changeSession, messages, setShowHistory } = useChatbot();
  const friendlyDate = new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  return (
    <div
      key={id}
      className="group flex cursor-pointer items-center justify-between rounded-lg bg-muted p-3 transition-colors hover:bg-muted/80"
      onClick={() => {
        setShowHistory(false);
        changeSession(id);
        console.log(JSON.stringify(messages));
      }}
    >
      <div>
        <div className="font-medium">{title}</div>
        <div className="text-sm text-muted-foreground">{friendlyDate}</div>
      </div>
      <Button
        variant={"ghost"}
        className="p-2 opacity-0 transition-all hover:bg-background/10 group-hover:opacity-100"
      >
        <Trash2 className="size-5 text-destructive" />
      </Button>
    </div>
  );
}
