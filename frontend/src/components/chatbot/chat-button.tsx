"use client";

import { slideAnimation } from "@/lib/animations";
import { useChatbot } from "@/providers/chatbot-provider";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export function ChatButton() {
  const { setIsOpen } = useChatbot();

  return (
    <motion.button
      initial={slideAnimation.initial}
      animate={slideAnimation.animate}
      exit={slideAnimation.exit}
      className="flex h-12 w-12 items-center justify-center rounded-full bg-primary shadow-lg hover:bg-primary/90"
      onClick={() => setIsOpen(true)}
    >
      <MessageCircle className="h-6 w-6 text-primary-foreground" />
    </motion.button>
  );
}
