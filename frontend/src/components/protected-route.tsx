"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      const callbackUrl = encodeURIComponent(window.location.pathname);
      router.push(`/signin?callbackUrl=${callbackUrl}`);
    }
  }, [status, router]);

  if (status == "loading") {
    return <div>Loading...</div>;
  }

  return status == "authenticated" ? <>{children}</> : null;
}
