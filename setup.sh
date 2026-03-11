#!/bin/bash
# Expense Tracking Dashboard - Quick Start Script (macOS/Linux)

echo ""
echo "========================================"
echo "Expense Tracking Dashboard"
echo "Quick Start Script"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "Detected Node.js version:"
node --version
echo ""

# Install dependencies
echo ""
echo "[1/4] Installing backend dependencies..."
cd server
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install backend dependencies"
    exit 1
fi
cd ..

echo ""
echo "[2/4] Installing frontend dependencies..."
cd client
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install frontend dependencies"
    exit 1
fi
cd ..

echo ""
echo "[3/4] Setting up environment files..."
if [ ! -f "server/.env" ]; then
    cp server/.env.example server/.env
    echo "Created server/.env file. Please update with your settings."
fi

echo ""
echo "[4/4] Setup complete!"
echo ""
echo "========================================"
echo "Next Steps:"
echo "========================================"
echo ""
echo "1. Ensure MongoDB is running:"
echo "   - Locally: mongod"
echo "   - Or use MongoDB Atlas connection string"
echo ""
echo "2. Update server/.env with your settings:"
echo "   - MONGODB_URI"
echo "   - JWT_SECRET"
echo ""
echo "3. To start development:"
echo "   - Terminal 1: cd server && npm run dev"
echo "   - Terminal 2: cd client && npm start"
echo ""
echo "4. Access the app at http://localhost:3000"
echo ""
