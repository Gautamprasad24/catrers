#!/bin/bash

echo ""
echo "======================================"
echo "  CaterSearch — Quick Start Script"
echo "======================================"
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
  echo "❌ Node.js is not installed."
  echo "   Please install from: https://nodejs.org (v18 or higher)"
  exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
  echo "⚠️  Node.js v18+ is required. You have $(node -v)"
  exit 1
fi

echo "✅ Node.js $(node -v) detected"
echo ""

# Setup backend
echo "📦 Installing backend dependencies..."
cd backend
cp -n .env.example .env 2>/dev/null && echo "✅ Created backend/.env" || echo "ℹ️  backend/.env already exists"
npm install --silent
echo "✅ Backend ready"
echo ""

# Setup frontend
echo "📦 Installing frontend dependencies..."
cd ../frontend
cp -n .env.example .env.local 2>/dev/null && echo "✅ Created frontend/.env.local" || echo "ℹ️  frontend/.env.local already exists"
npm install --silent
echo "✅ Frontend ready"
echo ""

echo "======================================"
echo "🚀 Setup complete!"
echo ""
echo "  Start backend:  cd backend && npm run dev"
echo "  Start frontend: cd frontend && npm run dev"
echo ""
echo "  Then open: http://localhost:3000/caterers"
echo "======================================"
echo ""
