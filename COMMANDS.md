# Quick Command Reference

## 🚀 Initial Setup

### Windows
```bash
setup-windows.bat
```

### macOS/Linux
```bash
chmod +x setup.sh
./setup.sh
```

---

## 📦 Installation Commands

### Backend
```bash
cd server
npm install
```

### Frontend
```bash
cd client
npm install
```

---

## 🏃 Running the Application

### Backend (Development)
```bash
cd server
npm run dev      # With auto-reload using nodemon
```

### Backend (Production)
```bash
cd server
npm start
```

### Frontend (Development)
```bash
cd client
npm start        # Starts on http://localhost:3000
```

### Frontend (Production Build)
```bash
cd client
npm run build    # Creates optimized build in /build directory
```

---

## 🧪 Testing

### Test a Single Endpoint (Example)
```bash
# Register User
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "confirmPassword": "password123"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'

# Get Profile (replace TOKEN with actual token)
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer TOKEN"

# Create Expense (replace TOKEN with actual token)
curl -X POST http://localhost:5000/api/expenses \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{
    "description": "Lunch",
    "amount": 15.50,
    "category": "Food",
    "date": "2024-03-11"
  }'
```

---

## 📋 Environment Setup

### Backend Configuration (.env)
```
MONGODB_URI=mongodb://localhost:27017/expense-tracker
JWT_SECRET=your_secret_key_here
PORT=5000
NODE_ENV=development
```

---

## 🐛 Troubleshooting Commands

### Check if MongoDB is Running
```bash
# Windows
tasklist | findstr mongod

# macOS/Linux
lsof -i :27017
```

### Kill Process on Port
```bash
# Windows - Port 5000 (Backend)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux - Port 5000
lsof -ti:5000 | xargs kill -9

# macOS/Linux - Port 3000 (Frontend)
lsof -ti:3000 | xargs kill -9
```

### Clear npm Cache
```bash
npm cache clean --force
```

### Reinstall Dependencies
```bash
# Backend
cd server
rm -rf node_modules package-lock.json
npm install

# Frontend
cd client
rm -rf node_modules package-lock.json
npm install
```

---

## 📊 Database Commands

### MongoDB Local Connection
```bash
# Start MongoDB server
mongod

# Connect to database
mongo

# List all databases
show dbs

# Use expense-tracker database
use expense-tracker

# List collections
show collections

# View users
db.users.find()

# View expenses
db.expenses.find()

# Count expenses
db.expenses.countDocuments()

# Clear collection
db.expenses.deleteMany({})

# Exit
exit
```

---

## 🔑 API Quick Reference

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints
```
POST   /auth/register       - Register new user
POST   /auth/login          - Login user
GET    /auth/profile        - Get user profile
```

### Expense Endpoints
```
POST   /expenses            - Create expense
GET    /expenses            - Get all expenses
GET    /expenses/:id        - Get specific expense
PUT    /expenses/:id        - Update expense
DELETE /expenses/:id        - Delete expense
```

### Report Endpoints
```
GET    /reports/summary     - Get summary report
GET    /reports/category-stats - Get category statistics
GET    /reports/monthly-trend - Get monthly trends
```

---

## 🌐 Browser Access

### Development
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000/api/health

### Test Credentials
```
Email: test@example.com
Password: password123
```

---

## 📝 File Editing

### Update Environment Variables
```bash
# Backend
nano server/.env           # macOS/Linux
notepad server\.env        # Windows

# Update with your MongoDB URI and JWT Secret
```

### Update API Endpoint (if deploying)
```javascript
// In client/src/pages/*.js
// Change from:
fetch('/api/...')

// To:
fetch('https://your-backend-url.com/api/...')
```

---

## 🚀 Deployment Commands

### Frontend Build for Deployment
```bash
cd client
npm run build
```

### Backend Ready for Production
```bash
# Set environment
export NODE_ENV=production

# Set secure JWT secret
export JWT_SECRET=your_super_secret_key

# Start server
npm start
```

---

## 📚 Documentation Files

Open in your editor or browser:
- `README.md` - Project overview
- `DATABASE.md` - Database schema
- `DEVELOPMENT.md` - Development guide
- `PROJECT_SUMMARY.md` - Complete summary
- `CHECKLIST.md` - Implementation checklist
- `Expense_Tracker_API.postman_collection.json` - Postman collection

---

## 🔄 Git Commands

### Initialize Git (if not already done)
```bash
git init
git add .
git commit -m "Initial commit: Expense Tracking Dashboard"
```

### Push to GitHub
```bash
git remote add origin https://github.com/yourusername/repo-name.git
git branch -M main
git push -u origin main
```

---

## 💡 Useful VS Code Extensions

- ES7+ React/Redux/React-Native snippets
- MongoDB for VS Code
- REST Client (for testing APIs)
- Postman (install the app or use web version)
- Code Spell Checker

---

## ⚡ Performance Tips

### Backend Optimization
```bash
# Install compression
cd server
npm install compression
```

### Frontend Optimization
```bash
# Create production build
cd client
npm run build

# Analyze bundle size
npm install --save-dev source-map-explorer
npm run analyze
```

---

## 🎓 Learning Resources

- **Express.js**: https://expressjs.com
- **React**: https://react.dev
- **MongoDB**: https://docs.mongodb.com
- **JWT**: https://jwt.io
- **Chart.js**: https://www.chartjs.org

---

## 📞 Quick Help

### Backend won't start?
- Check MongoDB is running
- Check `.env` file exists
- Check port 5000 is not in use
- Check Node.js is installed

### Frontend won't load?
- Check backend is running
- Check port 3000 is not in use
- Clear browser cache
- Check console for errors

### Database not connecting?
- Verify MongoDB connection string
- Check MongoDB is running
- Try connecting with MongoDB Compass

---

**Last Updated**: March 2024
**Project**: Expense Tracking Dashboard
**Status**: Production Ready ✅
