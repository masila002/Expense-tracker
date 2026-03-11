# PostgreSQL Quick Start - 5 Minute Setup

Get your PostgreSQL-based Expense Tracker running in 5 minutes!

## Prerequisites
- PostgreSQL installed (https://www.postgresql.org/download/)
- Node.js v14+ (https://nodejs.org/)
- Git (optional)

## ⚡ Quick Setup

### 1. Start PostgreSQL (1 min)

**Windows**
```bash
# PostgreSQL should auto-start on install
# Verify it's running
psql --version
```

**macOS**
```bash
brew services start postgresql
psql --version
```

**Linux**
```bash
sudo service postgresql start
psql --version
```

### 2. Create Database (1 min)

```bash
# Connect to PostgreSQL
psql -U postgres

# Inside psql prompt:
CREATE DATABASE expense_tracker;
CREATE USER expense_user WITH PASSWORD 'password123';
GRANT ALL PRIVILEGES ON DATABASE expense_tracker TO expense_user;
\q
```

**Verify Connection:**
```bash
psql -U expense_user -d expense_tracker -h localhost
\q
```

### 3. Configure Project (1 min)

```bash
cd "c:\Users\Francis\Desktop\Projects\Expense Tracking dashboard\server"

# Copy and edit environment file
copy .env.example .env
```

**Edit `server/.env`:**
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=expense_tracker
DB_USER=expense_user
DB_PASSWORD=password123
JWT_SECRET=your_super_secret_key_here
PORT=5000
NODE_ENV=development
```

### 4. Install Dependencies (1 min)

```bash
npm install
```

### 5. Start Server (1 min)

```bash
npm run dev
```

✅ **Server running at http://localhost:5000**

## 🚀 Next Steps

### Test Backend
```bash
# In another terminal, test API
curl http://localhost:5000/api/auth/register \
  -X POST \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","password":"password123"}'
```

### Start Frontend
```bash
cd client
npm start
```

✅ **App running at http://localhost:3000**

## 📋 API Endpoints

All endpoints work without any changes!

### Auth
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get profile

### Expenses
- `POST /api/expenses` - Add expense
- `GET /api/expenses` - List expenses
- `PUT /api/expenses/:id` - Edit expense
- `DELETE /api/expenses/:id` - Delete expense

### Reports
- `GET /api/reports/summary` - Total spending
- `GET /api/reports/category-stats` - By category
- `GET /api/reports/monthly-trend` - Monthly breakdown

## ❌ Troubleshooting

### Can't connect to PostgreSQL
```bash
# Check if running
pg_isready -h localhost -p 5432

# Restart PostgreSQL
# Windows: Services > PostgreSQL > Restart
# macOS: brew services restart postgresql
# Linux: sudo service postgresql restart
```

### Can't login to database
```bash
# Verify user exists
psql -U postgres -d expense_tracker
# List users: \du
# Exit: \q
```

### Port 5432 already in use
```bash
# Find what's using the port
# Windows: netstat -ano | findstr 5432
# macOS/Linux: lsof -i :5432

# Use different port in .env:
DB_PORT=5433
```

### npm install fails
```bash
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## 📚 Full Guides

| Guide | Purpose |
|-------|---------|
| [POSTGRESQL_SETUP.md](POSTGRESQL_SETUP.md) | Detailed PostgreSQL installation |
| [MIGRATION_GUIDE.md](MIGRATION_GUIDE.md) | MongoDB → PostgreSQL changes |
| [SEQUELIZE_CHEATSHEET.md](SEQUELIZE_CHEATSHEET.md) | Code examples & patterns |
| [VERIFICATION_CHECKLIST.md](VERIFICATION_CHECKLIST.md) | Full testing checklist |
| [README.md](README.md) | Project overview |

## 🎯 Common Tasks

### Add test expense
```javascript
// POST http://localhost:5000/api/expenses
// Headers: Authorization: Bearer YOUR_TOKEN
{
  "description": "Lunch",
  "amount": 15.50,
  "category": "Food",
  "date": "2024-01-15"
}
```

### Get expenses in date range
```
GET http://localhost:5000/api/expenses?startDate=2024-01-01&endDate=2024-01-31
Headers: Authorization: Bearer YOUR_TOKEN
```

### Get category breakdown
```
GET http://localhost:5000/api/reports/category-stats
Headers: Authorization: Bearer YOUR_TOKEN
```

### Get monthly trends
```
GET http://localhost:5000/api/reports/monthly-trend?startDate=2024-01-01&endDate=2024-12-31
Headers: Authorization: Bearer YOUR_TOKEN
```

## ✨ Features

✅ User authentication (register, login, JWT)  
✅ Add/edit/delete expenses  
✅ Categorize expenses (7 categories)  
✅ View expenses list with filtering  
✅ Summary statistics (total, count, average)  
✅ Category breakdown  
✅ Monthly trends  
✅ Interactive charts (Chart.js)  
✅ Responsive design  
✅ Data persistence  

## 🔒 Security

- Passwords hashed with bcrypt
- JWT tokens for authentication
- CORS enabled
- Input validation
- SQL injection prevention (via Sequelize)

## 📊 Tech Stack

- **Frontend**: React 18, React Router, Chart.js
- **Backend**: Express.js, Sequelize ORM
- **Database**: PostgreSQL
- **Auth**: JWT, bcryptjs

## 🎉 You're Done!

Your expense tracker is ready to use. Start adding expenses and tracking your spending!

---

**Questions?** Check the full guides or review the code documentation.

**Need help?** See the Troubleshooting section above.

**Ready to deploy?** The project is production-ready. See [README.md](README.md) for deployment options.
