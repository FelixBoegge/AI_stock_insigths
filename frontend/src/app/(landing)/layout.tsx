import { ModeToggle } from "@/components/ui/mode-toggle";
import React from "react";

export default function LandingPageLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <ModeToggle className="fixed top-4 right-4 z-50 scale-125"></ModeToggle>
      <>{children}</>
    </>
  )
}
