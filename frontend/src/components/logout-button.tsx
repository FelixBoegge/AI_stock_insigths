// components/LogoutButton.tsx
"use client";

import { signOut } from "next-auth/react";
import { useState } from "react";
import { Button, ButtonProps } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";

interface LogoutButtonProps extends Omit<ButtonProps, "onClick"> {
  redirectPath?: string;
  showConfirmation?: boolean;
  confirmationTitle?: string;
  confirmationDescription?: string;
}

export default function LogoutButton({
  redirectPath = "/signin",
  showConfirmation = false,
  confirmationTitle = "Logout Confirmation",
  confirmationDescription = "Are you sure you want to log out? You'll need to sign in again to access your account.",
  className,
  children,
  ...props
}: LogoutButtonProps) {
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);

      // Close the dialog first
      setIsAlertOpen(false);

      // Then sign out
      await signOut({
        redirect: true,
        callbackUrl: redirectPath,
      });

      // In case redirect doesn't happen immediately
      toast({
        title: "Logged out",
        description: "You have been successfully logged out.",
      });
    } catch (error) {
      console.error("Logout error:", error);
      toast({
        title: "Error",
        description: "Failed to log out. Please try again.",
        variant: "destructive",
      });
      setIsLoggingOut(false);
    }
  };

  // If confirmation is not required, just use a regular button
  if (!showConfirmation) {
    return (
      <Button
        className={cn(className, "")}
        onClick={handleLogout}
        disabled={isLoggingOut}
        {...props}
      >
        {isLoggingOut ? "Logging out..." : children || "Log out"}
      </Button>
    );
  }

  // With confirmation, use AlertDialog
  return (
    <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
      <AlertDialogTrigger asChild>
        <Button
          {...props}
          className={cn(className, "")}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsAlertOpen(true);
          }}
        >
          {children || "Log out"}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{confirmationTitle}</AlertDialogTitle>
          <AlertDialogDescription>
            {confirmationDescription}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            disabled={isLoggingOut}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsAlertOpen(false);
            }}
          >
            Cancel
          </AlertDialogCancel>
          <Button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleLogout();
            }}
            disabled={isLoggingOut}
            variant="destructive"
          >
            {isLoggingOut ? "Logging out..." : "Log out"}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
