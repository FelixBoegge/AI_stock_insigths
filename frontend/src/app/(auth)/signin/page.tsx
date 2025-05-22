"use client";
import Logo from "@/components/logo";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { loginFormSchema } from "@/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";
import { signIn } from "next-auth/react";

export default function SignIn() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";

  // Check for error in the URL (from NextAuth)
  const error = searchParams.get("error");

  // Display error message if present in URL
  if (error) {
    toast({
      title: "Authentication Error",
      description:
        error === "CredentialsSignin"
          ? "Invalid email or password"
          : "An error occurred during sign in",
      variant: "destructive",
    });
  }

  const form = useForm<z.infer<typeof loginFormSchema>>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof loginFormSchema>) => {
    try {
      setIsSubmitting(true);

      // Use NextAuth's signIn function instead of custom login
      const result = await signIn("credentials", {
        email: values.email,
        password: values.password,
        redirect: false,
        callbackUrl: decodeURIComponent(callbackUrl),
      });

      if (result?.error) {
        // Handle authentication error
        toast({
          title: "Error",
          description: "Invalid email or password. Please try again.",
          variant: "destructive",
        });
      } else {
        // Success - redirect to callback URL
        router.push(result?.url || callbackUrl);
        router.refresh(); // Refresh to update session

        toast({
          title: "Success",
          description: "Successfully signed in!",
          variant: "default",
        });
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="inset-0 flex h-dvh flex-col items-center justify-center px-5">
      <Card className="w-full max-w-[400px]">
        <CardHeader>
          <Logo />
          <CardDescription className="sr-only">Sign in form.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="flex flex-col gap-4"
            >
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        placeholder="Email Address"
                        {...field}
                        disabled={isSubmitting}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        placeholder="Password"
                        {...field}
                        type="password"
                        disabled={isSubmitting}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex items-center justify-between">
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Signing in..." : "Login"}
                </Button>

                <Button
                  variant={"link"}
                  className="px-0"
                  disabled={isSubmitting}
                >
                  Forgot Password?
                </Button>
              </div>

              <Button
                className="mx-auto text-muted"
                variant={"link"}
                asChild
                disabled={isSubmitting}
              >
                <Link href={"/register"} aria-label="link to register">
                  Or register
                </Link>
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
