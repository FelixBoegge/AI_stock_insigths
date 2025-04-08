# AI Stock Insights Chatbot - Frontend

## Project Overview

This project is an AI-powered chatbot designed to enhance the investment experience for retail stock market investors. The platform provides personalized stock insights aligned with user-defined preferences through an intuitive interface.

## UI/UX

- [Wireframes](https://fdmgroup.sharepoint.com/:f:/s/POD14/EtERmtw5K_dJuwq5chKndEQBD6mDfwoprPHkFi2mSRhM_w?e=BGRKyt)

## Tech Stack

- **Framework:** [Next.js 15 with App Router](https://nextjs.org/docs)
- **Language:** TypeScript, TSX
- **Styling:** [Tailwind CSS](https://v3.tailwindcss.com/)
- **UI Components:** [shadcn/ui](https://ui.shadcn.com/)
- **Form Handling:** React Hook Form with Zod validation
- **API Client:** Axios
- **Data Fetching:** [React Query (TanStack Query)](https://tanstack.com/query/v5/docs/framework/react/overview)
- **Icons:** [Lucide Icons](https://lucide.dev/icons/)

## Getting Started

### Prerequisites

- Node.js 18.0.0 or later
- npm

### Installation

1. Clone the repository:

```bash
git clone https://git.fdmgroup.com/Jacques.Musoni/aisi.git
cd aisi/frontend/
```

2. Install dependencies:

```bash
npm install
# or
npm i
```

3. Set up environment variables:

```bash
cp .env.example .env.local
```

4. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```txt

┌── app/                # Next.js App Router structure
│   ├── (auth)/         # Authentication routes (login, register)
│   ├── (dashboard)/    # Dashboard pages (protected routes)
│   ├── api/            # API routes
│   └── layout.tsx      # Root layout
│
├── components/         # Reusable components
│   ├── ui/             # shadcn/ui components
│   ├── chatbot/        # Chatbot-related components
│   └── dashboard/      # Dashboard-specific components
│
├── hooks/              # Custom React hooks
│   ├── use-stock-data.ts
│   ├── use-preferences.ts
│   └── use-chat.ts
│
├── lib/                # Utility functions and shared code
│   ├── actions/        # Server actions
│   ├── services/       # External service integrations
│   ├── utils/          # Helper functions
│   └── axios.ts        # Axios client
│
│
├── schemas/            # schemas for zod
│
└── types/              # TypeScript type definitions

```

## Server vs. Client Components

Next.js 15 with App Router introduces a clear distinction between server and client components:

**Server Components (Default)**

- Cannot use React hooks or browser APIs
- Better performance as they're rendered on the server
- Reduced client-side JavaScript
- Used for static or data-fetching components

**Client Components**

- Must include "use client" directive at the top of the file
- Can use React hooks, event handlers, and browser APIs
- Used for interactive components
- Any component using hooks like useState, useEffect, useQuery, etc.

Example client component:

```typescript
"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

export function StockSearch() {
  const [symbol, setSymbol] = useState("");
  // Rest of component
}
```

## Custom Hooks

Custom hooks should be created for reusable logic. Always remember that components using custom hooks must be client components.

- Example custom hook:

```typescript
// hooks/use-stock-data.ts
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export function useStockData(symbol: string) {
  return useQuery({
    queryKey: ["stock", symbol],
    queryFn: async () => {
      const { data } = await axios.get(`/api/stocks/${symbol}`);
      return data;
    },
    enabled: !!symbol,
  });
}
```

- Using the hook:

```typescript
"use client";

import { useStockData } from "@/hooks/use-stock-data";

export function StockInfo({ symbol }) {
  const { data, isLoading, error } = useStockData(symbol);

  // Component logic
}
```

## Development Guidelines

### Component Development

When creating new components:

- Decide if it should be a server or client component
- Add "use client" directive to any component using hooks
- Use shadcn/ui components wherever possible
- Follow the established folder structure
- Add TypeScript interfaces/types
- Use camel casing for variable and function names (e.g., `myVariable`, `fetchData`)
- Use kebab casing for file and folder names (e.g., `my-component.tsx`, `user-profile`)

### Styling

- Use Tailwind CSS for styling
- Extend the theme in tailwind.config.js if needed
- For thememing we're using [shadcn's intuitve themeing system](https://ui.shadcn.com/docs/dark-mode/next). If you want to change there is a nice [helper](https://shadesigner.com/) to view the colours and change

### Form Handling

All forms should use React Hook Form with Zod validation:

```typescript
// Example form schema
const formSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});
```

## Custom Hooks

- Create custom hooks for reusable logic
- Keep hooks focused on a single concern
- Name hooks with the use prefix (e.g., useStockData)
- Place all hooks in the /hooks directory

### API Integrations

- Keep API keys in .env.local and never commit them

## Contributing

1. Create a new branch from the frontend branch for each feature/fix:

```bash
git checkout front-end
git pull
git checkout -b feature/your-feature-name
```

2. Follow the project's coding standards
3. Create a PR targeting the frontend branch (not main)
4. Link relevant issues

> **Important:** We maintain separate branches for frontend and backend work. Always branch from and merge into the frontend branch for UI/UX work to keep concerns separated.
