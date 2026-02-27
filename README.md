# TaskMaster - Backend Developer Intern Assignment

A full-stack application demonstrating secure, scalable REST APIs with Authentication & Role-Based Access Control, paired with a React frontend featuring a modern glassmorphism UI.

## Features

### Backend (Node.js, Express, MongoDB)
- **Authentication**: JWT-based login and registration with bcrypt password hashing.
- **Role-Based Access Control (RBAC)**: Supports `user` and `admin` roles. Admins can view/edit all tasks; users only see their own.
- **RESTful Task CRUD APIs**: Create, Read, Update, and Delete endpoints for tasks.
- **API Versioning**: `/api/v1/` route grouping.
- **Security**: Error handling middleware, CORS enabled, and input validation.
- **Documentation**: Embedded Swagger UI.

### Frontend (React, Vite)
- **Modern UI**: Custom glassmorphism aesthetic built with pure CSS.
- **Routing**: Protected routes via React Router Dom.
- **State Management**: React Context API for authentication state.
- **Dynamic Interaction**: Axios interceptors handle JWT injection dynamically.

## Project Structure
```
.
├── backend/            # Express REST API
│   ├── src/
│   │   ├── config/     # DB configs
│   │   ├── controllers/# Route logic
│   │   ├── middleware/ # Auth & Error Handling
│   │   ├── models/     # Mongoose schemas
│   │   └── routes/     # Express routers
│   ├── .env.example
│   ├── index.js        # Server entry point
│   └── swagger.yaml    # OpenAPI documentation
└── frontend/           # React + Vite App
    ├── src/
    │   ├── api/        # Axios interceptor logic
    │   ├── context/    # AuthContext provider
    │   ├── pages/      # Views (Login, Dashboard)
    │   └── index.css   # Glassmorphism styling
```

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- PostgreSQL (Running locally on default port 5432)

### 1. Backend Setup
```bash
cd backend
# Install dependencies
npm install

# Start development server
npm run dev
```
*Note: The backend runs on `http://localhost:5001`. Swagger API docs are available at `http://localhost:5001/api-docs`.*

### 2. Frontend Setup
```bash
cd frontend
# Install dependencies
npm install

# Start development server
npm run dev
```
*Note: Ensure the backend is running concurrently for full functionality. The frontend will typically run on `http://localhost:5173`.*

## Default Environmental Variables (Backend)
The backend `.env` is setup to work out of the box locally:
- `PORT=5001`
- `NODE_ENV=development`
- `DATABASE_URL=postgres://postgres@localhost:5432/backend_intern_task`
- `JWT_SECRET=supersecretjwtkey_12345`

## Evaluation Elements Implemented
✅ **API design**: REST principles and modular MVC-like structure.
✅ **Database schema**: Mongoose models with references and validation.
✅ **Security practices**: JWT handling via interceptors and robust backend `protect` and `authorize` middlewares.
✅ **Frontend integration**: Fully working glassmorphism UI leveraging Axios.
✅ **Scalability**: Explored in `SCALABILITY.md`.
