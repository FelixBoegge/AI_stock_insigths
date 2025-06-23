"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Textarea } from "@/components/ui/textarea";
import { ProfileObjType } from "@/types/entities";
import { profileFormSchema } from "@/schemas";
import { useEffect } from "react";

interface ProfileFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: string;
  profile?: ProfileObjType;
  onSubmit: (values: z.infer<typeof profileFormSchema>) => void;
}

export function ProfileForm({
  open,
  onOpenChange,
  user,
  profile,
  onSubmit,
}: ProfileFormProps) {
  const form = useForm<z.infer<typeof profileFormSchema>>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: profile
      ? {
          user,
          profile_name: profile.profile_name,
          location: profile.location,
          risk_appetite: profile.risk_appetite,
          investment_time_horizon: profile.investment_time_horizon,
          esg_preferences: profile.esg_preferences,
          stock_types: profile.stock_types,
        }
      : {
          user,
          profile_name: "",
          location: "",
          risk_appetite: "medium",
          investment_time_horizon: "medium",
          esg_preferences: "",
          stock_types: "",
        },
  });

  useEffect(() => {
    if (profile) {
      form.reset({
        user,
        profile_name: profile.profile_name,
        location: profile.location,
        risk_appetite: profile.risk_appetite,
        investment_time_horizon: profile.investment_time_horizon,
        esg_preferences: profile.esg_preferences,
        stock_types: profile.stock_types,
      });
    } else {
      form.reset({
        user,
        profile_name: "",
        location: "",
        risk_appetite: "medium",
        investment_time_horizon: "medium",
        esg_preferences: "",
        stock_types: "",
      });
    }
  }, [profile, user, form]);

  const handleSubmit = (values: z.infer<typeof profileFormSchema>) => {
    onSubmit(values);
    form.reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {profile ? "Edit Profile" : "Create New Profile"}
          </DialogTitle>
          <DialogDescription>
            {profile
              ? "Update your investment profile details below."
              : "Fill in the details to create a new investment profile."}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-4"
          >
            <FormField
              control={form.control}
              name="profile_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Profile Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Retirement Fund" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Location</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., US Markets" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="risk_appetite"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Risk Appetite</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select risk level" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormDescription>
                      Your comfort with market volatility
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="investment_time_horizon"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Time Horizon</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select time horizon" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="short">Short-term</SelectItem>
                        <SelectItem value="medium">Medium-term</SelectItem>
                        <SelectItem value="long">Long-term</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormDescription>
                      Expected investment duration
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="esg_preferences"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Investment Preferences</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., Dividend Stocks, ETFs"
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="stock_types"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Preferred Stock Types</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., Blue Chip, Index Funds"
                      className="resize-none"
                      {...field}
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
              <Button type="submit" disabled={!form.formState.isDirty}>
                {profile ? "Update Profile" : "Create Profile"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
