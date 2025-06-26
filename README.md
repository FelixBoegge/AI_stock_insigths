# Quick Start

## Prerequisites

- Node.js 18.0.0 or later
- npm
- Docker Desktop
- Python 3.10 or later, with the modules `django` and `secrets`

## Back-End

1. Clone the repository and navigate to the created folder:

   ```bash
   git clone https://git.fdmgroup.com/Jacques.Musoni/aisi.git
   cd aisi/
   ```

2. Move to Repo/backend


   ```bash
   cd backend
   ```

3. Create a file called `.env` (no file extension) in the current folder with the following entries:

```txt
GROQ_API_KEY=groq_key

DJANGO_SECRET_KEY=your_secret_key
DATABASE_URL=postgres://postgres:postgres@db:5432/aisi_db
JWT_SECRET=your_jwt_secret
DEBUG=True
```

4. Replace placeholders in `.env` with actual values:

- Replace `groq_key` with a Groq key generated with the [online Groq console](https://console.groq.com/keys).
- Replace `your_secret_key` with the output of the following command:

```bash
python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
```

- Replace `your_jwt_secret` with the output of the following command:

```bash
python -c "import secrets; print(secrets.token_hex(32))"
```

5. Start Docker Desktop and make sure it is running properly.

6. Start the backend server using Docker:

   ```bash
   docker-compose up --build
   ```

## Front-End

1. Clone the repository (unless already done in Back-End section, then only navigate to the Front-End folder):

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

3. Create a file called `.env.local` (no file extension) in the current folder with the following entries:

```txt
NEXTAUTH_SECRET=
NEXTAUTH_URL='http://localhost:3000/api/auth'
NEXT_PUBLIC_API_URL='http://localhost:8000'
FINANCIAL_MODELING_API_KEY=
FINANCIAL_MODELING_API_URL='https://financialmodelingprep.com/api/v3/stock/list'
```

4. Run the following command to generate a NextAuth secret and automatically add it to `.env.local`:

```bash
npx auth secret
```

5. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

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

┌── api/				# provides functionality to call backend API
│   ├── fetchers		# read data in the backend
│   ├── mutations		# create, update, delete data in the backend
│   ├── axios.ts		#
│   └── axiosLocal.ts	#
│
├── app/                # Next.js App Router structure
│   ├── (auth)/			# Authentication routes (login, register)
│   ├── (dashboard)/	# Dashboard pages (protected routes)
│   ├── (landing)/		# Landing page
│   ├── api/            # API routes
│	├── testchat/		# Test chat
│	├── layout.tsx      # Root layout
│   └── not-found.tsx	# "Not Found" page
│
├── assets/         	# Assets such as images
│
├── components/         # Reusable components
│   ├── chatbot/        # Chatbot-related components
│   ├── profiles/		# Profile-related components
│   ├── stocks/			# Stocks-related components
│   ├── ui/             # shadcn/ui components
│   ├── logo.tsx
│   ├── logout-button.tsx
│   ├── nav.tsx
│   └── protected-route.tsx
│
├── constants/         	# Constants defined for the entire project
│
├── hooks/              # Custom React hooks
│   ├── data/			# interaction with backend
│	├── util/			# frontend functionality only
│   └── use-toast.ts	# Toast for user notification
│
├── lib/                # Utility functions and shared code
│
├── providers/
│
├── schemas/            # schemas for zod
│
├── types/              # TypeScript type definitions
│
└── middleware.ts		# Middleware functionality related to user authentication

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

### Example workflow for implementing a new endpoint from the backend

- Define the entity transmitted in the body in `types/entities.ts`
- Write a function in `api/fetchers` (for Read operation) or `api/mutations` (for Create, Update, Delete operation)
- Create a new hook in `hooks/`.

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


# AI Stock Insights Chatbot - Backend

## Project Overview

This is the backend service for the AI-powered stock insights chatbot. Built using Django, it provides API endpoints that serve personalized stock market insights to the frontend application. The backend processes user requests, fetches stock data, and integrates AI-driven analytics for enhanced investment insights.

## TODO: Tech Stack

- **Framework:** [Django](https://www.djangoproject.com/)
- **Language:** Python
- **Database:** TODO: PostgreSQL
- **API Framework:** Django REST Framework (DRF)
- **Authentication:** JWT (JSON Web Tokens)
- **Containerization:** Docker & Docker Compose


## Getting Started

### Prerequisites

- Docker Desktop installed
- Python 3.10 or later (if running locally without Docker)

### Installation & Setup

#### Running with Docker (Recommended)

1. Clone the repository:

   ```bash
   git clone https://git.fdmgroup.com/Jacques.Musoni/aisi.git
   cd aisi/
   ```

2. Move to Repo/backend


   ```bash
   cd backend
   ```

3. Start the backend server using Docker:

   ```bash
   docker-compose up --build
   ```

4. The API will be available at:
   - `http://localhost:8000/api/`

#### TODO: Running Locally (Without Docker)

1. Create and activate a virtual environment:

   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows use: venv\Scripts\activate
   ```

2. Install dependencies:

   ```bash
   pip install -r requirements.txt
   ```

3. Apply database migrations:

   ```bash
   python manage.py migrate
   ```

4. Start the development server:

   ```bash
   python manage.py runserver
   ```

## TODO: Project Structure

```txt

┌── apps/					#
│	├── migrations/			# Database migrations
│	├── __init.py__
│	├── admin.py
│	├── apps.py
│	├── models.py			# Definition of models
│	├── serializers.py		# Serializers for JSON from objects
│	├── urls.py				# Specified URLs for backend endpoints
│	├── views_*.py			# Provides views relating to the specified functionality
│	└── views.py         # View for the actual Chatbot interaction via GROQ API
│
├── backend/
│	├── apps/
│	├── __init.py__
│	├── settings.py
│	├── swagger.py
│	├── urls.py
│	└── wsgi.py
│
├── fixtures/				# preset data
│
├── Dockerfile
├── docker-compose.yml		# Docker Compose configuration
├── manage.py				# Python dependencies
├── requirements.txt		# Python dependencies
└── yfinance_cache.sqlite
```

## API Endpoints

The backend exposes RESTful API endpoints under `/api/`. Reference `backend/apps/url.py` or Swagger for a full list and usage instructions. The following groups of endpoints exist:

- Chatbot Endpoints
   - Interaction with the chatbot
- User Endpoints
   - Registrations
   - Login
   - Logout
   - Retrieve user
   - Delete user
   - Change password
- User Profile Endpoints
   - Create profile
   - Update profile
   - Delete profile
   - Retrieve profiles for user
- Company Preferences Endpoints
   - Retrieve/ create company preferences
   - Update/ delete compnay preferences
- User Favourite Stocks Endpoints
   - Get favorite stocks for a user
   - Create favorite stock for a user
   - Delete a fovorite stock for a user
- yfinance Endpoints
   - Retrieve all stock tickers for current Dow Jones stocks
   - Retrieve details of particular stock
   - Retrieve latest news realted to particular stock
   - Retrieve historical price for particular stock
- Chat history Endpoints
   - Create chat session
   - Retrieve all chat sessions for particular user
   - Delete chat session
   - Retrieve all messesages related to specific chat session

## TODO: Environment Variables

The backend uses a `.env` file to manage environment-specific configurations. Key variables include:

```txt
DJANGO_SECRET_KEY=your_secret_key
DATABASE_URL=postgres://user:password@db:5432/dbname
REDIS_URL=redis://redis:6379/0
JWT_SECRET=your_jwt_secret
DEBUG=True
```

