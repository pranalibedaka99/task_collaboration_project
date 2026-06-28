# Task Collaboration Platform

A full-stack task management and collaboration app with a React frontend and a FastAPI backend. The platform supports secure authentication, role-based access control, task assignment, user management, email verification, password recovery, and task notifications.

## Overview

This project is split into two parts:

- `task-management-frontend` - React application for the user interface
- `task_collab_api` - FastAPI application that powers authentication, users, tasks, and email workflows

The frontend communicates with the API through Axios and uses token-based authentication with access and refresh tokens.

## Key Features

- User signup with email verification
- Login with JWT access and refresh tokens
- Password reset flow by email
- Role-based access control
- Dashboard for task overview
- Task creation, update, deletion, and filtering
- Admin user management
- Assignment notifications by email
- Protected routes in the frontend
- Refresh token handling for seamless sessions

## Tech Stack

### Frontend

- React 19
- React Router
- Axios
- Bootstrap
- Tailwind CSS

### Backend

- FastAPI
- SQLModel / SQLAlchemy
- PostgreSQL
- Redis
- Alembic
- FastAPI Mail / SMTP
- JWT authentication

## Project Structure

```text
task-management-frontend/
task_collab_api/
```

### Frontend Structure

- `src/components` - reusable UI components
- `src/pages` - application pages
- `src/api` - API client modules
- `src/contexts` - authentication state management
- `src/hooks` - custom hooks
- `src/utils` - helper functions

### Backend Structure

- `src/auth` - authentication, token, verification, and password reset logic
- `src/users` - user management APIs and services
- `src/tasks` - task CRUD, filtering, and assignment emails
- `src/db` - database models and session setup
- `src/core` - application settings
- `migrations` - Alembic migration history

## Setup Instructions

### 1. Clone the repositories

```bash
git clone <your-frontend-repo-url>
git clone <your-backend-repo-url>
```

### 2. Backend setup

Go to the API project:

```bash
cd task_collab_api
```

Create a virtual environment and install dependencies:

```bash
python -m venv venv
source venv/bin/activate  # macOS/Linux
venv\Scripts\activate     # Windows
pip install -r requirements.txt
```

Create a `.env` file in the backend root with the required values:

```env
DATABASE_URL=postgresql+asyncpg://<user>:<password>@<host>:<port>/<database>
JWT_SECRET=<your-secret>
JWT_ALGORITHM=HS256
REDIS_HOST=localhost
REDIS_PORT=6379
MAIL_USERNAME=<smtp-username>
MAIL_PASSWORD=<smtp-password>
MAIL_FROM=<sender-email>
MAIL_PORT=<smtp-port>
MAIL_SERVER=<smtp-host>
MAIL_FROM_NAME=<display-name>
DOMAIN=localhost:8000
```

Run database migrations:

```bash
alembic upgrade head
```

Start the API server:

```bash
uvicorn src:app --reload
```

The API will be available at:

```text
http://localhost:8000
```

FastAPI docs:

```text
http://localhost:8000/docs
```

### 3. Frontend setup

Go to the frontend project:

```bash
cd task-management-frontend
```

Install dependencies:

```bash
npm install
```

Start the React app:

```bash
npm start
```

The frontend will run at:

```text
http://localhost:3000
```

## Configuration Notes

- The frontend Axios client is configured to call the backend at `http://localhost:8000`
- CORS is configured in the API for the React development server at `http://localhost:3000`
- Access tokens are stored in `localStorage`
- Refresh tokens are used to request a new access token when the current token expires

## Main API Endpoints

### Auth

- `POST /api/v1/auth/signup`
- `POST /api/v1/auth/login`
- `GET /api/v1/auth/me`
- `GET /api/v1/auth/refresh_token`
- `GET /api/v1/auth/logout`
- `GET /api/v1/auth/verify/{token}`
- `POST /api/v1/auth/pasword-reset`
- `POST /api/v1/auth/password-reset-confirm/{token}`

### Users

- `GET /api/v1/users/users/`
- `GET /api/v1/users/user/{uid}`
- `PATCH /api/v1/users/user/{uid}/role`
- `DELETE /api/v1/users/user/{uid}`

### Tasks

- `POST /api/v1/tasks/create_task`
- `POST /api/v1/tasks/all`
- `GET /api/v1/tasks/{task_id}`
- `POST /api/v1/tasks/update_task?task_uid=...`
- `DELETE /api/v1/tasks/delete_task?task_uid=...`

## Roles

The application supports role-based access control. Based on the current codebase, the main roles are:

- `admin`
- `manager`
- `user`
- `employee`

## Notes

- Email verification is required after signup.
- Managers and admins can create tasks.
- Admins can manage users and delete tasks.
- Regular users can only see tasks assigned to them or created by them unless broader access is granted.

## License

Add your preferred license before publishing the project on GitHub.
