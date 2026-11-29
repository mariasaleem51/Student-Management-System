# Student Management Frontend

This directory contains the React and Vite frontend for the Student Management System.

## Features

- Student dashboard and summary cards
- Add-student form
- Student directory
- Student search
- Student deletion
- Responsive sidebar and mobile layout

## Development

Install dependencies:

```powershell
npm install
```

Start the development server:

```powershell
npm run dev
```

The frontend expects the backend API at `http://localhost:5000/api/students`. The API URL is configured in `src/App.jsx`.

## Scripts

```text
npm run dev      Start the Vite development server
npm run build    Create a production build in dist/
npm run lint     Run ESLint
npm run preview  Preview the production build
```

For full setup instructions, environment configuration, database setup, API documentation, and troubleshooting, see the [project README](../README.md).
