"use client";
import { useState } from "react";
import { StockCard } from "./stock-card";
import { AddStockButton } from "./add-stock-button";
import { useToast } from "@/hooks/use-toast";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogAction,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";
import { StockObjType } from "@/types/entities";
import { z } from "zod";
import { stockFormSchema } from "@/schemas";
import { useSession } from "next-auth/react";
import { useStock } from "@/hooks/data/use-stocks";
import { useDeleteStock } from "@/hooks/data/use-delete-stock";
import { useCreateStock } from "@/hooks/data/use-create-stocks";
import { StockForm } from "./stock-form";
import { DialogTitle } from "@radix-ui/react-dialog";

export function StockManager() {
  const { data } = useSession();
  const userId = data?.user.id ?? "";
  const { data: stocks, isLoading, isError } = useStock(userId);

  const { mutate: deleteStock, isError: deleteError } = useDeleteStock();
  const { mutate: createStock, isError: createError } = useCreateStock();
  const [isFormOpen, setIsFormOpen] = useState(false);

  const [deleteStockId, setDeleteStockId] = useState<{
    userId: string;
    stockId: string;
  } | null>(null);
  const { toast } = useToast();

  const handleAddStock = () => {
    setIsFormOpen(true);
  };

  const handleDeleteStock = (userId: string, stockId: string) => {
    setDeleteStockId({ userId, stockId: stockId });
  };

  const confirmDelete = () => {
    if (!deleteStockId) return;
    deleteStock(deleteStockId);
    toast({
      title: "Stock removed",
      description: "The stock has been removed.",
    });
    setDeleteStockId(null);
  };

  const handleFormSubmit = (values: z.infer<typeof stockFormSchema>) => {
    if (values.name && values.short_version) {
      createStock({ userId: values.user_id, form: values });
      if (!createError) {
        toast({
          title: "Stock added",
          description:
            "Your new favourite has been added.",
        });
      } else {
        toast({
          title: "Unable to add favourite stock",
          description: "Your favourite has not been saved. Try again",
        });
      }
    }
  };
  if (!stocks) return <div>Loading...</div>;
    return (
      <>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {stocks.map((stock) => (
              <motion.div
                key={stock.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                transition={{ duration: 0.3 }}
                layout
              >
                <StockCard
                  stock={stock}
                  onDelete={() => handleDeleteStock(userId, stock.id)}
                />
              </motion.div>
            ))}
          </AnimatePresence>

          <AddStockButton onClick={handleAddStock} />
        </div>

        <StockForm
          open={isFormOpen}
          onOpenChange={setIsFormOpen}
          user_id={userId}
          onSubmit={handleFormSubmit}
        />

        <AlertDialog
            open={!!deleteStockId}
            onOpenChange={(open: boolean) => {
                if (!open) setDeleteStockId(null);
            }}
            >
            <AlertDialogContent>
                <AlertDialogHeader>
                <AlertDialogTitle className="text-lg font-semibold">
                    Remove Stock
                </AlertDialogTitle>
                <AlertDialogDescription>
                    Are you sure? This will permanently remove the stock from your favourites. This action cannot be undone.
                </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                    onClick={confirmDelete}
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                >
                    Delete
                </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>

      </>
    );
}
