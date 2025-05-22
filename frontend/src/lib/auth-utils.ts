// lib/auth-utils.ts
import { Session } from "next-auth";

export async function updateSession(newTokens: {
  accessToken: string;
  refreshToken?: string;
}) {
  // Call the update-session API route
  const response = await fetch("/api/auth/update-session", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newTokens),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to update session");
  }

  // Force a session reload
  // This is a workaround until the session is properly updated
  window.location.reload();

  return await response.json();
}
