import React from "react";

import { Chatbot } from "@/components/chatbot/chatbot";
import Navbar from "@/components/navbar";

export default function layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <main className="min-h-[100dvh] bg-card">
        <Navbar username="John Doe" notificationCount={3} />
        <div className="container mx-auto px-4 pt-24">{children}</div>
      </main>
      <Chatbot />
    </>
  );
}
