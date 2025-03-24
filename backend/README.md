# AI Stock Insights Chatbot - Backend

## Project Overview

This is the backend service for the AI-powered stock insights chatbot. Built using Django, it provides API endpoints that serve personalized stock market insights to the frontend application. The backend processes user requests, fetches stock data, and integrates AI-driven analytics for enhanced investment insights.

## TODO: Tech Stack

- **Framework:** [Django](https://www.djangoproject.com/)
- **Language:** Python
- **Database:** TODO: PostgreSQL
- **API Framework:** Django REST Framework (DRF)
- **Authentication:** TODO:  JWT (JSON Web Tokens)
- **Containerization:** Docker & Docker Compose


## Getting Started

### Prerequisites

- Docker Desktop installed
- Python 3.10 or later (if running locally without Docker)

### Installation & Setup

#### Running with Docker (Recommended)

1. Clone the repository:

   ```bash
   git clone https://git.fdmgroup.com/Kacper.Kukula/aisi.git
   cd aisi/
   ```

2. Move to Repo/backend/backend


   ```bash
   cd backend
   cd backend
   ```

3. Start the backend server using Docker:

   ```bash
   docker-compose up --build
   ```

4. TODO: The API will be available at:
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

┌── backend/               # Root directory
│   ├── api/               # API endpoints & views
│   ├── authentication/    # JWT authentication logic
│   ├── stock_data/        # Stock market data processing
│   ├── ai_engine/         # AI-based recommendation engine
│   ├── core/              # Project settings and configurations
│   ├── database/          # Models and migrations
│   ├── services/          # External API integrations (e.g., stock market data)
│   ├── tasks/             # Celery background tasks
│   ├── tests/             # Unit and integration tests
│   ├── utils/             # Helper functions and utilities
│   └── wsgi.py            # WSGI entry point
│
├── config/                # Django settings and environment variables
│
├── docker/                # Docker-related files
│
├── docs/                  # Documentation
│
├── requirements.txt       # Python dependencies
└── docker-compose.yml     # Docker Compose configuration
```

## TODO: API Endpoints

The backend exposes RESTful API endpoints under `/api/`. Some key endpoints include:

### Authentication
- `POST /api/auth/register/` - User registration
- `POST /api/auth/login/` - User login (JWT-based)
- `POST /api/auth/logout/` - User logout

### Stock Data
- `GET /api/stocks/` - Fetch stock market data
- `GET /api/stocks/{ticker}/` - Get stock details by ticker

### AI Insights
- `POST /api/insights/` - Get AI-driven investment insights based on user preferences

### User Preferences
- `GET /api/preferences/` - Fetch user investment preferences
- `PUT /api/preferences/` - Update user preferences

## TODO: Environment Variables

The backend uses a `.env` file to manage environment-specific configurations. Key variables include:

```txt
DJANGO_SECRET_KEY=your_secret_key
DATABASE_URL=postgres://user:password@db:5432/dbname
REDIS_URL=redis://redis:6379/0
JWT_SECRET=your_jwt_secret
DEBUG=True
```

