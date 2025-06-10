"use client";
import { useEffect } from "react";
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
    user_id: string;
    stock?: StockObjType;
    onOpenChange: (open: boolean) => void;
    onSubmit: (values: z.infer<typeof stockFormSchema>) => void;
}

const supported = {
    "Apple Inc." : "AAPL",
    "Amgen Inc." : "AMGN",
    "Amazon.com Inc." : "AMZN",
    "American Express Company" : "AXP",
    "Boeing Company" : "BA",
    "Caterpillar Inc." : "CAT",
    "Salesforce.com Inc." : "CRM",
    "Cisco Systems Inc." : "CSCO",
    "Chevron Corporation" : "CVX",
    "The Walt Disney Company" : "DIS",
    "Goldman Sachs Group Inc." : "GS",
    "The Home Depot Inc." : "HD",
    "Honeywell International Inc." : "HON",
    "International Business Machines Corporation" : "IBM",
    "Johnson & Johnson" : "JNJ",
    "JPMorgan Chase & Co." : "JPM",
    "The Coca-Cola Company" : "KO",
    "McDonald's Corporation" : "MCD",
    "3M Company" : "MMM",
    "Merck & Co. Inc." : "MRK",
    "Microsoft Corporation" : "MSFT",
    "Nike Inc." : "NKE",
    "NVIDIA Corporation" : "NVDA",
    "Procter & Gamble Company" : "PG",
    "Sherwin-Williams Company" : "SHW",
    "The Travelers Companies Inc." : "TRV",
    "UnitedHealth Group Incorporated" : "UNH",
    "Visa Inc." : "V",
    "Verizon Communications Inc." : "VZ",
    "Walmart Inc." : "WMT"
};

export function StockForm({ open, user_id, stock, onSubmit, onOpenChange }: StockFormProps) {
    const form = useForm<z.infer<typeof stockFormSchema>>({
        resolver: zodResolver(stockFormSchema),
        defaultValues: {
            user_id: user_id,
            name: "",
            short_version: "",
        },
    });

    // Reset form values when stock or user_id changes
    useEffect(() => {
        form.reset(
            stock
                ? {
                    user_id: user_id,
                    name: stock.name ?? "",
                    short_version: stock.short_version ?? "",
                }
                : {
                    user_id: user_id,
                    name: "",
                    short_version: "",
                }
        );
    }, [stock, user_id, form]);

    const handleSubmit = (values: z.infer<typeof stockFormSchema>) => {
        onSubmit(values);
        form.reset();
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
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
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Stock Name</FormLabel>
                                    <FormControl>
                                        <select
                                            className="w-full border rounded px-3 py-2"
                                            value={field.value}
                                            onChange={(e) => {
                                                const value = e.target.value;
                                                field.onChange(value);
                                                form.setValue(
                                                    "short_version",
                                                    supported[value as keyof typeof supported] || ""
                                                );
                                            }}
                                        >
                                            <option value="">Select stock name</option>
                                            {Object.keys(supported).map((name) => (
                                                <option key={name} value={name}>
                                                    {name}
                                                </option>
                                            ))}
                                        </select>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="short_version"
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
