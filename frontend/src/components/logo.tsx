import React from "react";

export default function Logo() {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="text-4xl font-bold tracking-wider text-foreground">
        AISI
      </div>
      <div className="h-1 w-full max-w-16 bg-gradient-to-r from-primary via-primary to-transparent" />
    </div>
  );
}
