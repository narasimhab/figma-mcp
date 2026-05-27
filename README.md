# Figma MCP Full-Stack Application

This repository contains a full-stack web application scaffolded from the provided Figma design.

## Project structure

- `frontend/` - React + Vite + Tailwind CSS application
- `backend/` - Node.js + Express + Sequelize backend
- `backend/migrations/` - SQL schema and sample seed files

## Features

- Responsive React UI with React Router
- REST API for project data
- SQL database schema for projects
- CRUD-ready backend endpoints
- Environment variable configuration
- Tailwind CSS styling
- Error handling and loading states

## Setup

### 1. Install dependencies

```bash
cd backend
npm install
cd ../frontend
npm install
```

### 2. Configure environment

Copy `backend/.env.example` to `backend/.env` and update values.

Example using MySQL:

```env
PORT=5000
DATABASE_URL=mysql://user:password@localhost:3306/figma_mcp_db
JWT_SECRET=replace-with-a-secure-secret
```

### 3. Run database migrations

Create the database, then apply migrations manually:

```sql
CREATE DATABASE figma_mcp_db;
USE figma_mcp_db;
SOURCE backend/migrations/001-create-projects-table.sql;
SOURCE backend/migrations/002-seed-projects.sql;
```

### 4. Start backend

```bash
cd backend
npm run dev
```

### 5. Start frontend

```bash
cd frontend
npm run dev
```

Frontend will proxy API requests to backend at `/api`.

## API documentation

### GET /api/projects
Fetch all projects.

Response:
- `200 OK` JSON array of project objects.

### POST /api/projects
Create a new project.

Request body:
- `name` (string)
- `description` (string)
- `status` (string)
- `ownerName` (string)
- `dueDate` (string ISO)
- `progress` (number)

Response:
- `201 Created` project object

### GET /api/projects/:id
Get details for a single project.

Response:
- `200 OK` project object
- `404 Not Found` if missing

### PUT /api/projects/:id
Update a project.

Request body may include fields from project schema.

Response:
- `200 OK` updated project object
- `404 Not Found` if missing

### DELETE /api/projects/:id
Delete a project.

Response:
- `204 No Content`

## Notes

- The frontend currently includes mock authentication flow for navigation.
- To add real auth, implement JWT login/register routes and secure endpoints with middleware.
- Replace `DATABASE_URL` and `JWT_SECRET` with production credentials.
