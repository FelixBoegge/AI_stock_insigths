import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { jwtDecode } from "jwt-decode";

// Create a function to refresh the token that can be used in both places
async function refreshAccessToken(token: any) {
  try {
    // Make a request to the refresh endpoint
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/refresh/`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          refresh: token.refreshToken,
        }),
      },
    );

    const refreshedTokens = await response.json();

    if (!response.ok) {
      throw refreshedTokens;
    }

    // Get current time in seconds
    const currentTime = Math.floor(Date.now() / 1000);

    // Parse the new access token to get its expiration
    let newExpiresAt = null;
    try {
      const decoded = jwtDecode(refreshedTokens.access);
      newExpiresAt = decoded.exp;
    } catch (error) {
      console.error("Failed to decode refreshed JWT:", error);
    }

    return {
      ...token,
      accessToken: refreshedTokens.access,
      refreshToken: refreshedTokens.refresh || token.refreshToken, // Use new refresh token if provided
      exp: newExpiresAt || currentTime + 5 * 60, // Default to 5 minutes if we couldn't decode
      refreshedAt: currentTime,
    };
  } catch (error) {
    console.error("Error refreshing access token", error);

    // Return the original token with an error flag
    return {
      ...token,
      error: "RefreshAccessTokenError",
    };
  }
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        try {
          // Use fetch instead of axios for more direct control and better error handling
          const response = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/login/`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                email: credentials.email,
                password: credentials.password,
              }),
            },
          );

          if (!response.ok) {
            console.error("Login failed:", response.status);
            return null;
          }

          const data = await response.json();

          if (data && data.user) {
            // Return user data with tokens
            return {
              id: data.user.id.toString(),
              email: data.user.email,
              accessToken: data.access,
              refreshToken: data.refresh,
              ...data.user,
            };
          }
          return null;
        } catch (error) {
          console.error("Authorization error:", error);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, trigger, session }) {
      // Initial sign in
      if (user) {
        // When user first signs in
        token.accessToken = user.accessToken;
        token.refreshToken = user.refreshToken;
        token.user = {
          id: user.id,
          email: user.email,
          // Include any other user properties you need
        };

        // Decode the JWT to get expiration time
        if (user.accessToken) {
          try {
            const decoded = jwtDecode(user.accessToken);
            if (decoded.exp) {
              token.exp = decoded.exp;
            }
          } catch (error) {
            console.error("Failed to decode JWT:", error);
          }
        }

        // Return the new token
        return token;
      }

      // Handle explicit token update from session update
      // This is triggered when update() is called from the client
      if (trigger === "update" && session?.accessToken) {
        token.accessToken = session.accessToken;

        if (session.refreshToken) {
          token.refreshToken = session.refreshToken;
        }

        // Update expiration if available
        if (session.accessToken) {
          try {
            const decoded = jwtDecode(session.accessToken);
            if (decoded.exp) {
              token.exp = decoded.exp;
              // Reset error flag if it exists
              if (token.error === "RefreshAccessTokenError") {
                delete token.error;
              }
            }
          } catch (error) {
            console.error("Failed to decode JWT during update:", error);
          }
        }

        return token;
      }

      // Automatic token refresh based on expiration
      const currentTime = Math.floor(Date.now() / 1000);

      // Check if token needs refreshing (less than 1 minute remaining or already expired)
      const shouldRefresh = !token.exp || currentTime > token.exp - 60;

      // Also check if there was a previous refresh error to avoid constant refresh attempts
      const hasRefreshError = token.error === "RefreshAccessTokenError";

      if (!shouldRefresh || hasRefreshError) {
        return token;
      }

      // Token has expired or is about to expire, try to refresh it
      return refreshAccessToken(token);
    },

    async session({ session, token }) {
      // Surface the access token and user details to the client
      session.accessToken = token.accessToken;
      session.refreshToken = token.refreshToken;
      session.error = token.error;

      // Add user info to the session
      if (token.user) {
        session.user = {
          ...session.user,
          ...token.user,
        };
      }

      return session;
    },
  },
  events: {
    async signOut({ token }) {
      // Attempt to blacklist the refresh token on logout
      if (token?.refreshToken) {
        try {
          await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/logout/`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token.accessToken}`,
              },
              body: JSON.stringify({
                refresh: token.refreshToken,
              }),
            },
          );
        } catch (error) {
          console.error("Error during logout:", error);
        }
      }
    },
  },
  pages: {
    signIn: "/signin",
    error: "/signin",
  },
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  secret: process.env.NEXTAUTH_SECRET,
  debug: process.env.NODE_ENV === "development",
};
