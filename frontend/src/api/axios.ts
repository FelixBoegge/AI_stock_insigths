// lib/api.ts
import axios from "axios";
import createAuthRefreshInterceptor from "axios-auth-refresh";
import { getSession, signOut } from "next-auth/react";

const api = axios.create({
  baseURL:
    `${process.env.NEXT_PUBLIC_API_URL}/api/v1` ||
    "http://localhost:8000/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// Add request interceptor for auth headers
api.interceptors.request.use(
  async (config) => {
    if (typeof window !== "undefined") {
      const session = await getSession();
      if (session?.accessToken) {
        config.headers.Authorization = `Bearer ${session.accessToken}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Define the refresh logic
const refreshAuthLogic = async (failedRequest: any) => {
  try {
    const session = await getSession();

    if (!session?.refreshToken) {
      throw new Error("No refresh token available");
    }

    // Make a request to the refresh endpoint
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1"}/auth/refresh/`,
      { refresh: session.refreshToken },
    );

    const { access, refresh } = response.data;

    // Update the NextAuth session
    await fetch("/api/auth/update-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        accessToken: access,
        refreshToken: refresh || session.refreshToken,
      }),
    });

    // Update the failed request with the new token
    failedRequest.response.config.headers.Authorization = `Bearer ${access}`;

    return Promise.resolve();
  } catch (error) {
    // Handle refresh failure - redirect to login
    await signOut({ redirect: true, callbackUrl: "/signin" });
    return Promise.reject(error);
  }
};

// Attach the refresh logic to the axios instance
createAuthRefreshInterceptor(api, refreshAuthLogic, {
  statusCodes: [401], // Only trigger on 401 responses
});

export default api;
