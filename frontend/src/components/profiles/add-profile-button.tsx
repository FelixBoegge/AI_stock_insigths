"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";

interface AddProfileButtonProps {
  onClick: () => void;
}

export function AddProfileButton({ onClick }: AddProfileButtonProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
      className="h-full"
    >
      <Card
        onClick={onClick}
        className="flex h-full cursor-pointer flex-col items-center justify-center border-dashed bg-muted/40 p-6 transition-colors duration-200 hover:bg-muted/60"
      >
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="rounded-full bg-primary/10 p-3">
            <Plus className="h-8 w-8 text-primary" />
          </div>
          <div>
            <h3 className="font-medium">Create New Profile</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Add a new investment profile
            </p>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
