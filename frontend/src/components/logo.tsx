import React from "react";

export default function Logo() {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="text-4xl font-bold tracking-wider text-foreground">
        AISI
      </div>
      <div className="h-[3px] w-full max-w-[70px] rounded-full bg-gradient-to-r from-primary via-primary to-transparent" />
    </div>
  );
}
