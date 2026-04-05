# Task Management System

A full-stack Task Management System built with Node.js, Express, Prisma, and Next.js.

## Tech Stack
- **Backend**: Node.js, TypeScript, Express, Prisma (MySQL)
- **Frontend**: Next.js (App Router), TypeScript, Tailwind CSS, Axios
- **Authentication**: JWT (Access & Refresh Tokens), bcrypt

## Prerequisites
- Node.js (v18 or higher)
- MySQL Server

## Setup Instructions

### 1. Database Configuration
Update the `backend/.env` file with your MySQL connection string:
```
DATABASE_URL="mysql://root:password@localhost:3306/task_mgmt"
ACCESS_TOKEN_SECRET="your_secret_here"
REFRESH_TOKEN_SECRET="your_secret_here"
```

### 2. Backend Setup
```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## Features
- **User Authentication**: Secure register, login, and logout with JWT refresh token system.
- **Task Management**: Create, read, update, delete, and toggle task status.
- **Advanced Filtering**: Filter tasks by status and search by title.
- **Pagination**: Efficiently load tasks in batches.
- **Responsive UI**: Modern, mobile-friendly design with premium aesthetics.
- **Toast Notifications**: Real-time feedback for all user actions.
