import React from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { motion, AnimatePresence } from "framer-motion";
import { fadeVariants } from "@/lib/animations";

interface LoadingChatsProps {
  messageCount?: number; // Number of loading message skeletons to display
  isLoading?: boolean;
}

export default function LoadingChats({
  messageCount = 3,
  isLoading,
}: LoadingChatsProps) {
  const skeletons = Array.from({ length: messageCount }).map((_, index) => {
    const isUser = index % 2 !== 1; // Alternate between assistant and user messages

    return (
      <div
        key={index}
        className={`mb-4 flex w-full ${isUser ? "justify-end" : "justify-start"}`}
      >
        <div
          className={`flex max-w-[80%] flex-col ${
            isUser ? "items-end" : "items-start"
          }`}
        >
          <div
            className={`rounded-lg p-4 ${
              isUser ? "rounded-br-none bg-primary" : "rounded-bl-none bg-muted"
            }`}
          >
            <div className="flex flex-col gap-2">
              <Skeleton
                className={`h-4 ${isUser ? "bg-primary-foreground/50" : "bg-muted-foreground/20"} ${
                  Math.random() > 0.5 ? "w-[180px]" : "w-[120px]"
                }`}
              />
              <Skeleton
                className={`h-4 ${isUser ? "bg-primary-foreground/50" : "bg-muted-foreground/20"} ${
                  Math.random() > 0.3 ? "w-[240px]" : "w-[160px]"
                }`}
              />
              {Math.random() > 0.4 && (
                <Skeleton
                  className={`h-4 ${isUser ? "bg-primary-foreground/50" : "bg-muted-foreground/20"} w-[200px]`}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    );
  });

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="flex w-full flex-col space-y-2 overflow-y-auto"
          variants={fadeVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          key="loading-skeleton"
        >
          {skeletons}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
