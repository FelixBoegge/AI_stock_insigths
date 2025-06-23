"use client";
import { useEffect, useMemo, useRef, useState } from "react";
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
import * as Select from "@radix-ui/react-select";
import { companyDomains } from "@/constants";

interface StockFormProps {
    open: boolean;
    user_id: string;
    stock?: StockObjType;
    onOpenChange: (open: boolean) => void;
    onSubmit: (values: z.infer<typeof stockFormSchema>) => void;
}
function useDebouncedValue(value: string, delay: number) {
    const [debounced, setDebounced] = useState(value);
    useEffect(() => {
        const handler = setTimeout(() => setDebounced(value), delay);
        return () => clearTimeout(handler);
    }, [value, delay]);
    return debounced;
}

export function StockForm({ open, user_id, stock, onSubmit, onOpenChange }: StockFormProps) {

    const options = Object.entries(companyDomains).map(([name, symbol]) => ({
        name: name,
        short_version: symbol,
    }));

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

    // --- Filtering logic ---
    const [search, setSearch] = useState("");
    const searchInputRef = useRef<HTMLInputElement>(null);

    // Focus search input when dropdown opens
    useEffect(() => {
        if (open && searchInputRef.current) {
            const ancestor = searchInputRef.current.closest("[aria-hidden]");
            if(!ancestor || ancestor.getAttribute("aria-hidden") != "true") {
                searchInputRef.current.focus();
            }
        }
    }, [open]);

    // Filter options based on search
    const debouncedSearch = useDebouncedValue(search, 500);
    const filteredOptions = useMemo(() => {
        console.log("Filtering options with search:", debouncedSearch);
        if (debouncedSearch) {
            const filtered = options.filter(option =>
            option.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
            option.short_version.toLowerCase().includes(debouncedSearch.toLowerCase())
            );
            console.log("Filtered options:", filtered);
            return filtered.slice(0, 25); // Limit to 25 results
        }
        // If no search term, return all options but limit to 25
        return options.slice(0, 25);
        }, [debouncedSearch]);


    return (
        <Dialog open={open} onOpenChange={onOpenChange} modal={false}>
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
                        <div className="mb-2">
                            <input
                                type="text"
                                placeholder="Search stocks..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                className="w-full px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-fdm-green transition"
                            />
                        </div>
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>
                                        Stock Name
                                    </FormLabel>
                                    <FormControl>
                                        <Select.Root
                                        value={field.value}
                                        onValueChange={(value) => {
                                            field.onChange(value);
                                            form.setValue("short_version", companyDomains[value] || "");
                                        }}
                                        >
                                        <Select.Trigger className="
                                            w-full flex items-center justify-between
                                            border
                                            rounded-lg px-3 py-2
                                            shadow-sm
                                            bg-fdm-light-gray
                                            text-white
                                            focus:outline-none focus:ring-2 focus:ring-fdm-green
                                            transition
                                            ">
                                            <Select.Value
                                                placeholder="Select stock name"
                                                className="text-black"
                                            />
                                            <svg
                                                className="w-4 h-4 ml-2 text-fdm-green"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </Select.Trigger>
                                        <Select.Content className="bg-fdm-light-gray rounded-lg z-50 max-h-14 overflow-y-auto">
                                            {filteredOptions.length === 0 ? (
                                                <div className="p-3 text-center">No stocks found</div>
                                            ) : (
                                                filteredOptions.map((option) => (
                                                    <Select.Item
                                                    key={option.name}
                                                    value={option.name}
                                                    className="px-4 py-2 cursor-pointer hover:bg-fdm-light-gray data-[state=checked]:bg-fdm-green data-[highlighted]:bg-fdm-light-gray rounded transition"
                                                    >
                                                    <Select.ItemText>
                                                    <span className="font-medium">{option.name} - </span>
                                                    <span>{option.short_version}</span>
                                                    </Select.ItemText>
                                                </Select.Item>
                                                ))
                                            )}
                                        </Select.Content>
                                        </Select.Root>
                                    </FormControl>
                                    <FormMessage className="mt-1 text-xs text-red-500" />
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
                                        <Input
                                            placeholder="stock short name"
                                            {...field}
                                            disabled
                                        />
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
                            <Button
                                type="submit"
                                disabled={!form.formState.isDirty}
                            >
                                {stock ? "Update Stock" : "Add Stock"}
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
