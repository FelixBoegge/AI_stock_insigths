"use client";

import {
  Card,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { motion } from "framer-motion";
import { StockObjType } from "@/types/entities";
import { Identicon } from "../ui/identicon";

interface StockCardProps {
  stock: StockObjType;
  onDelete: (userId: string, stockId: string) => void;
}

export function StockCard({ stock, onDelete }: StockCardProps) {

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className="h-full"
    >
      <Card className="flex h-full flex-col transition-all duration-200 hover:shadow-md">
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <Identicon
             seed={`${stock.id}`}
                size={48}
                className="rounded-lg"
              />
              <div>
                <CardTitle className="text-lg">
                  {stock.name} ({stock.short_version})
                </CardTitle>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(stock.user_id, stock.id)}
              className="h-8 w-8 rounded-full opacity-70 hover:bg-destructive/10 hover:text-destructive hover:opacity-100"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
      </Card>
    </motion.div>
  );
}
