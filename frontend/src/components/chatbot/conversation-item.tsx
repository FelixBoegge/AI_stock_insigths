import { Trash2 } from "lucide-react";
import React from "react";
import { Button } from "../ui/button";

type ConversationItemProps = Readonly<{
  id: number;
  title: string;
  date: string;
}>;

export function ConversationItem({ id, title, date }: ConversationItemProps) {
  return (
    <div
      key={id}
      className="group flex cursor-pointer items-center justify-between rounded-lg bg-muted p-3 transition-colors hover:bg-muted/80"
    >
      <div>
        <div className="font-medium">{title}</div>
        <div className="text-sm text-muted-foreground">{date}</div>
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
