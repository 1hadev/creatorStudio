# React + Flask

A simple full-stack project with a React frontend and Flask backend.

## Prerequisites

- Python 3.10+
- Node.js 18+

## Quick start

```bash
chmod +x start.sh
./start.sh
```

This will:

- Create a Python virtualenv and install backend dependencies (first run only)
- Install frontend npm dependencies (first run only)
- Start the Flask API at **http://localhost:4567**
- Start the Vite dev server at **http://localhost:3456**

Press `Ctrl+C` to stop both servers.

## Project structure

```
backend/     Flask API (port 4567)
frontend/    React app via Vite (port 3456)
start.sh     Starts both servers locally
```

## API endpoints

| Endpoint        | Description              |
|-----------------|--------------------------|
| `GET /api/health`  | Health check          |
| `GET /api/message` | Sample greeting       |

The frontend proxies `/api` requests to the backend during development.
