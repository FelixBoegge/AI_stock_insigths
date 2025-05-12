# AI Stock Insights Chatbot - Backend

## Project Overview

This is the backend service for the AI-powered stock insights chatbot. Built using Django, it provides API endpoints that serve personalized stock market insights to the frontend application. The backend processes user requests, fetches stock data, and integrates AI-driven analytics for enhanced investment insights.

## Tech Stack

- **Framework:** [Django](https://www.djangoproject.com/)
- **Language:** Python
- **Database:** PostgreSQL
- **API Framework:** Django REST Framework (DRF)
- **Authentication:** TODO: JWT (JSON Web Tokens)
- **Containerization:** Docker & Docker Compose
- **External APIs:** groq, [yfinance](https://yfinance-python.org/), [yahoo_fin](https://theautomatic.net/yahoo_fin-documentation/)

## TODO List -- immediate next steps

### Endpoint development

- CORS settings
- add example input output on API documentation
- groq api call to extract user query requirements
- integrate yahoo finance data to AI prompt construction
- User Authentication and creation -- then fix the delete session endpoint
- Add a ChatSession summary via LLM, change ChatSession Model to store this

### For better output results

- modify system prompt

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

3. Create .env file and add the `groq_api_key` (see below)

4. Start the backend server using Docker:

   ```bash
   docker-compose up --build
   ```

5. The API will be available at:
   - `http://localhost:8000/api/`

#### Running Locally (Without Docker)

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

4. Create .env file and add the `groq_api_key` (see below)

5. Start the development server:

   ```bash
   python manage.py runserver
   ```

## Project Structure

```txt
┌── backend/               # Root directory
│   ├── apps/              # Django applications (business logic)
│   │   ├── __init__.py
│   │   ├── migrations/    # Database migrations
│   │   ├── admin.py       # Admin panel configurations
│   │   ├── apps.py        # App configurations
│   │   ├── company_views.py # Company-related views
│   │   ├── models.py      # Database models
│   │   ├── profile_views.py # profile-related views
│   │   ├── serializers.py # API serializers
│   │   ├── urls.py        # App-specific URL routing
│   │   ├── views.py       # Main views for APIs
│   ├── fixtures/          # Mock data and initial data load
│   │   ├── mock_data.json # Sample mock data loaded on docker build
│   ├── staticfiles/       # Static assets loaded on docker build
│   ├── backend/           # Django project settings directory
│   │   ├── __init__.py
│   │   ├── settings.py    # Django settings
│   │   ├── swagger.py     # Swagger documentation settings
│   │   ├── urls.py        # Root URL configuration
│   │   ├── wsgi.py        # WSGI entry point
│   ├── manage.py          # Django management script
├── .env                   # Environment variables
├── .gitignore             # Git ignore file
├── docker-compose.yml     # Docker Compose configuration
├── Dockerfile             # Docker build file
├── README.md              # API and project documentation
├── requirements.txt       # Python dependencies
```

## API Endpoints

Please refer to the [ERD diagram document](https://fdmgroup.sharepoint.com/:w:/s/POD14/EedO4Z4kX_FMtHOdsUrO54IBCdeQmajNTDqZnssb_dKrNQ?e=Cia9BV) and the [postman collection](https://www.postman.com/interstellar-firefly-100489/aisi-public/) for examples.

Endpoint documentations are also available at `http://localhost:8000/swagger/` or `http://localhost:8000/redoc/`

All endpoints starts with a prefix `api/`. You can edit the prefix in `backend/urls.py`.

### 2. Profiles & Company Preferences

- `GET /v1/profiles/{profile_id}/` - Fetch or update user profile
- `GET /v1/profiles/{profile_id}/company-preferences/` - List company preferences
- `POST /v1/profiles/{profile_id}/company-preferences/` - Create a new company preference
- `PUT /v1/profiles/{profile_id}/company-preferences/{preference_id}/` - Update an existing company preference
- `DELETE /v1/profiles/{profile_id}/company-preferences/{preference_id}/` - Delete a company preference
- `DELETE /v1/profiles/edit-delete/{profile_id}/` - Delete a Profile

### 3. Yahoo Finance

- `GET /v1/companies/` - Retrieve a list of companies
- `GET /v1/companies/search/` - Search for companies
- `GET /v1/companies/{ticker}/` - Get company details by ticker
- `GET /v1/companies/{ticker}/news/` - Fetch latest company news
- `GET /v1/companies/{ticker}/historical/` - Get historical stock data

### 6. Chatbot & Chat History

- `POST /chatbot/query` - Send a query to the chatbot
- `POST /chatbot/query/{session_id}` - Send a query within a specific chat session
- `POST /v1/chatbot/sessions/` - Start a new chat session
- `GET /v1/chatbot/sessions/{session_id}/messages/` - Retrieve messages from a specific chat session
- `GET /v1/chatbot/sessions/{user_id}` - Fetch all chat sessions for a user
- `DELETE /v1/chatbot/sessions/{session_id}/` - Delete a specific chat session

## TODO: Environment Variables

The backend uses a `.env` file to manage environment-specific configurations. Key variables include:

```txt
GROQ_API_KEY=groq_key

DJANGO_SECRET_KEY=your_secret_key
DATABASE_URL=postgres://user:password@db:5432/dbname
JWT_SECRET=your_jwt_secret
DEBUG=True
```
