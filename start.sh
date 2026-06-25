#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")" && pwd)"
BACKEND_PID=""
FRONTEND_PID=""

cleanup() {
  echo ""
  echo "Shutting down servers..."
  [[ -n "$BACKEND_PID" ]] && kill "$BACKEND_PID" 2>/dev/null || true
  [[ -n "$FRONTEND_PID" ]] && kill "$FRONTEND_PID" 2>/dev/null || true
  wait 2>/dev/null || true
  echo "Done."
}

trap cleanup EXIT INT TERM

echo "Starting Flask backend on http://localhost:4567 ..."
(
  cd "$ROOT/backend"
  if [[ ! -d .venv ]]; then
    python3 -m venv .venv
    .venv/bin/pip install -q -r requirements.txt
  fi
  .venv/bin/python app.py
) &
BACKEND_PID=$!

echo "Starting React frontend on http://localhost:3456 ..."
(
  cd "$ROOT/frontend"
  if [[ ! -d node_modules ]]; then
    npm install
  fi
  npm run dev
) &
FRONTEND_PID=$!

echo ""
echo "Both servers are running."
echo "  Frontend: http://localhost:3456"
echo "  Backend:  http://localhost:4567"
echo ""
echo "Press Ctrl+C to stop."

wait
