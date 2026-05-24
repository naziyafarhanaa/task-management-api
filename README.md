# Task Management API

A backend REST API for managing tasks and projects with authentication.

## Tech Stack
- Node.js + Express
- MongoDB Atlas
- JWT Authentication

## Features
- User Registration & Login
- Create, Read, Update, Delete Projects
- Create, Read, Update, Delete Tasks
- JWT Protected Routes
- Task Status System (Pending, In Progress, Completed)

## API Endpoints

### Auth
- POST /api/auth/register
- POST /api/auth/login

### Projects
- GET /api/projects
- POST /api/projects
- PUT /api/projects/:id
- DELETE /api/projects/:id

### Tasks
- GET /api/tasks
- POST /api/tasks
- PUT /api/tasks/:id
- DELETE /api/tasks/:id

## Setup
1. Clone the repo
2. Run `npm install`
3. Add `.env` file with MONGO_URI, JWT_SECRET, PORT
4. Run `npm run dev`