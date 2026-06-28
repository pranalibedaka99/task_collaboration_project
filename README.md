# Task Collaboration Platform

Full-stack task collaboration app with a FastAPI backend and a React frontend.

## Repository Layout

- `task_collab_api` - backend API, authentication, users, tasks, and email workflows
- `task-management-frontend` - frontend UI for interacting with the API

## Key Features

- User signup, login, logout, and JWT authentication
- Email verification and password reset
- Role-based access control for admin, manager, user, and employee
- Task creation, update, deletion, filtering, and assignment
- Email notifications for task activity
- Protected frontend routes

## Tech Stack

### Frontend

- React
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
- SMTP email support
- JWT authentication

## Getting Started

### 1. Backend

```bash
cd task_collab_api
python -m venv venv
source venv/bin/activate  # macOS/Linux
venv\Scripts\activate     # Windows
pip install -r requirements.txt
```

Create a `.env` file in `task_collab_api/` with the required backend settings, then run:

```bash
alembic upgrade head
uvicorn src:app --reload
```

Backend URLs:

- API: `http://localhost:8000`
- Docs: `http://localhost:8000/docs`

### 2. Frontend

```bash
cd task-management-frontend
npm install
npm start
```

Frontend URL:

- `http://localhost:3000`

## Configuration Notes

- The frontend is configured to call the backend at `http://localhost:8000`
- The backend allows requests from the React development server at `http://localhost:3000`
- Access and refresh tokens are stored in browser local storage

## Documentation

- Backend-specific details: [`task_collab_api/README.md`](task_collab_api/README.md)
- Frontend-specific details: [`task-management-frontend/README.md`](task-management-frontend/README.md)

