# Task Collaboration Platform

A full-stack task management and collaboration platform built with a React frontend and a FastAPI backend. The application includes authentication, role-based access control, task assignment, email verification, password recovery, and admin user management.

## Repository Overview

This project is organized as a simple two-app workspace:

- `task_collab_api` - backend API built with FastAPI
- `task-management-frontend` - frontend built with React

## Features

- Secure signup, login, and logout flow
- Email verification after registration
- Password reset via email
- JWT-based authentication with refresh tokens
- Role-based access control for `admin`, `manager`, `user`, and `employee`
- Task creation, update, deletion, and filtering
- Task assignment notifications by email
- Admin user management
- Protected frontend routes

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
task_collab_api/
task-management-frontend/
```

## Getting Started

### 1. Clone the repositories

```bash
git clone <your-backend-repo-url>
git clone <your-frontend-repo-url>
```

### 2. Backend setup

```bash
cd task_collab_api
python -m venv venv
source venv/bin/activate  # macOS/Linux
venv\Scripts\activate     # Windows
pip install -r requirements.txt
```

Create a `.env` file in the backend root:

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

Run migrations:

```bash
alembic upgrade head
```

Start the API:

```bash
uvicorn src:app --reload
```

API URL:

```text
http://localhost:8000
```

Swagger docs:

```text
http://localhost:8000/docs
```

### 3. Frontend setup

```bash
cd task-management-frontend
npm install
npm start
```

Frontend URL:

```text
http://localhost:3000
```

## API Highlights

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

## Deployment Notes

- The frontend API client currently points to `http://localhost:8000`
- CORS is configured in the backend for the React development server on `http://localhost:3000`
- Access tokens and refresh tokens are stored in browser local storage
- For production, update the backend domain and frontend API base URL accordingly

## Recommended GitHub Repo Description

`Full-stack task collaboration platform built with React and FastAPI. Features include authentication, role-based access control, task management, email verification, and password reset.`

## Recommended GitHub Tags

`react`, `fastapi`, `python`, `javascript`, `postgresql`, `redis`, `sqlmodel`, `jwt`, `task-management`, `full-stack`, `authentication`, `role-based-access-control`

## License

Choose and add a license before publishing the repository publicly.
