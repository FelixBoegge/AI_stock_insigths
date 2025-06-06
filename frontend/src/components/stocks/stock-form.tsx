"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "@/components/ui/form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { stockFormSchema } from "@/schemas";
import { StockObjType } from "@/types/entities";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@radix-ui/react-dialog";
import { DialogFooter, DialogHeader } from "../ui/dialog";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { Input } from "../ui/input";

interface StockFormProps {
    open: boolean;
    user: string;
    stock?: StockObjType;
    onOpenChange: (open: boolean) => void;
    onSubmit: (values: z.infer<typeof stockFormSchema>) => void;
}

export function StockForm({ open, user, stock, onSubmit, onOpenChange }: StockFormProps) {
    const form = useForm<z.infer<typeof stockFormSchema>>({
        resolver: zodResolver(stockFormSchema),
        defaultValues: stock
            ? {
                user,
                stock_name: stock.name,
                stock_short_name: stock.shortName,
            }
            : {
                user,
                stock_name: "",
                stock_short_name: "",
            },
    });

    const handleSubmit = (values: z.infer<typeof stockFormSchema>) => {
        onSubmit(values);
        form.reset();
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={() => form.reset()}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>
                        {stock ? "Edit Stock" : "Add Stock"}
                    </DialogTitle>
                    <DialogDescription>
                        {stock
                            ? "Update the stock details."
                            : "Add a new stock to your favourites."}
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form 
                        onSubmit={form.handleSubmit(handleSubmit)} 
                        className="space-y-4"
                    >
                        <FormField
                            control={form.control}
                            name="stock_name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Stock Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Enter stock name" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="stock_short_name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Stock Short Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Enter stock short name" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <DialogFooter>
                            <Button
                            variant="outline"
                            type="button"
                            onClick={() => onOpenChange(false)}
                            >
                            Cancel
                            </Button>
                            <Button type="submit" disabled={!form.formState.isDirty}>
                            {stock ? "Update Stock" : "Add Stock"}
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}