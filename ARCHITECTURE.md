# PostgreSQL Architecture - Visual Guide

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         BROWSER                             │
│              (React 18 - Port 3000)                         │
└──────────────────────┬──────────────────────────────────────┘
                       │ HTTP/REST API
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                  EXPRESS.JS SERVER                          │
│                  (Port 5000)                                │
├─────────────────────────────────────────────────────────────┤
│  Routes                │  Controllers           │ Middleware │
│  ├─ /auth             │  ├─ authController    │ ├─ Auth    │
│  ├─ /expenses         │  ├─ expenseController │ ├─ Validate│
│  └─ /reports          │  └─ reportController  │ └─ CORS    │
└──────────────────────┬──────────────────────────────────────┘
                       │ Sequelize ORM
                       ▼
┌─────────────────────────────────────────────────────────────┐
│                    MODELS LAYER                             │
├─────────────────────────────────────────────────────────────┤
│  ├─ User Model (users table)                               │
│  │  ├─ id (UUID)                                           │
│  │  ├─ name, email, password                               │
│  │  └─ hasMany Expenses (association)                      │
│  │                                                          │
│  ├─ Expense Model (expenses table)                         │
│  │  ├─ id (UUID)                                           │
│  │  ├─ description, amount, category                       │
│  │  ├─ date                                                │
│  │  └─ belongsTo User (association)                        │
│  │                                                          │
│  └─ models/index.js (initialization)                       │
│     ├─ Sequelize instance                                  │
│     ├─ PostgreSQL configuration                            │
│     └─ Associations setup                                  │
└──────────────────────┬──────────────────────────────────────┘
                       │ pg driver (TCP)
                       ▼
┌─────────────────────────────────────────────────────────────┐
│             POSTGRESQL DATABASE                            │
│              (Localhost:5432)                              │
├─────────────────────────────────────────────────────────────┤
│  Database: expense_tracker                                 │
│  ├─ users table                                            │
│  │  ├─ PK: id (UUID)                                       │
│  │  ├─ name VARCHAR(255)                                   │
│  │  ├─ email VARCHAR(255) UNIQUE                           │
│  │  ├─ password VARCHAR(255)                               │
│  │  └─ timestamps (createdAt, updatedAt)                   │
│  │                                                          │
│  └─ expenses table                                         │
│     ├─ PK: id (UUID)                                       │
│     ├─ FK: userId → users.id (CASCADE DELETE)              │
│     ├─ description VARCHAR(255)                            │
│     ├─ amount DECIMAL(10,2)                                │
│     ├─ category VARCHAR (7 enum values)                    │
│     ├─ date TIMESTAMP                                      │
│     └─ timestamps (createdAt, updatedAt)                   │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow

### User Registration Flow
```
Browser
  ↓ POST /api/auth/register
Express Router
  ↓ authController.register()
Input Validation (express-validator)
  ↓ valid ✓
User Model (Sequelize)
  ↓ User.create({name, email, password})
PostgreSQL
  ↓ Hash password (bcryptjs hook)
  ↓ INSERT into users table
  ↓ Return created user
Generate JWT Token
  ↓
Return Token to Browser
```

### Expense Creation Flow
```
Browser (with JWT Token)
  ↓ POST /api/expenses
Auth Middleware (verify JWT)
  ↓ verified ✓
Express Router
  ↓ expenseController.create()
Input Validation
  ↓ valid ✓
Expense Model (Sequelize)
  ↓ Expense.create({...})
PostgreSQL
  ↓ INSERT into expenses table
  ↓ Return created expense with id
Return Expense to Browser
  ↓
Update Frontend UI
```

### Report Generation Flow
```
Browser (with JWT Token)
  ↓ GET /api/reports/category-stats
Auth Middleware
  ↓ verified ✓
Express Router
  ↓ reportController.categoryStats()
Sequelize Query
  ├─ GROUP BY category
  ├─ SUM(amount) for each category
  └─ Filter by userId
PostgreSQL
  ↓ SELECT category, SUM(amount)
  ↓ FROM expenses
  ↓ WHERE userId = ?
  ↓ GROUP BY category
  ↓ Returns aggregated results
Parse & Format Results
  ↓
Return JSON to Browser
  ↓
Render Chart.js Visualization
```

## File Structure

```
server/
├── src/
│   ├── models/
│   │   ├── index.js          ← Database initialization
│   │   ├── User.js           ← User model (Sequelize)
│   │   └── Expense.js        ← Expense model (Sequelize)
│   ├── controllers/
│   │   ├── authController.js ← Auth logic (Sequelize queries)
│   │   ├── expenseController.js ← CRUD logic (Sequelize)
│   │   └── reportController.js  ← Aggregations (SQL functions)
│   ├── routes/
│   │   ├── auth.js
│   │   ├── expenses.js
│   │   └── reports.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── validation.js
│   └── server.js             ← Express app setup
├── .env.example              ← Updated with PostgreSQL config
└── package.json              ← Updated dependencies

client/
└── src/
    └── (React app - unchanged)
```

## Controller Methods

### AuthController
```
POST /register
  │
  ├─ validate input
  ├─ check if email exists (User.findOne)
  ├─ hash password (bcrypt hook)
  ├─ create user (User.create)
  ├─ generate JWT
  └─ return token

POST /login
  │
  ├─ validate input
  ├─ find user (User.findOne)
  ├─ compare password (comparePassword method)
  ├─ generate JWT
  └─ return token

GET /profile
  │
  ├─ verify JWT token
  ├─ get userId from token
  ├─ fetch user (User.findByPk)
  └─ return user data (without password)
```

### ExpenseController
```
POST /expenses
  │
  ├─ verify JWT
  ├─ validate input
  ├─ create expense (Expense.create)
  └─ return created expense

GET /expenses
  │
  ├─ verify JWT
  ├─ filter by userId
  ├─ apply date filters (if provided)
  ├─ fetch expenses (Expense.findAll)
  ├─ sort by date DESC
  └─ return list

GET /expenses/:id
  │
  ├─ verify JWT
  ├─ fetch expense (Expense.findByPk)
  ├─ verify ownership
  └─ return expense

PUT /expenses/:id
  │
  ├─ verify JWT
  ├─ fetch expense
  ├─ verify ownership
  ├─ validate new data
  ├─ update (expense.update)
  └─ return updated expense

DELETE /expenses/:id
  │
  ├─ verify JWT
  ├─ fetch expense
  ├─ verify ownership
  ├─ delete (expense.destroy)
  └─ return 204 No Content
```

### ReportController
```
GET /reports/summary
  │
  ├─ verify JWT
  ├─ filter by userId & date range
  ├─ SQL aggregations:
  │  ├─ COUNT(*) as count
  │  ├─ SUM(amount) as total
  │  └─ AVG(amount) as average
  └─ return summary object

GET /reports/category-stats
  │
  ├─ verify JWT
  ├─ filter by userId & date range
  ├─ SQL aggregations:
  │  ├─ GROUP BY category
  │  ├─ SUM(amount) per category
  │  └─ COUNT(*) per category
  └─ return array of category stats

GET /reports/monthly-trend
  │
  ├─ verify JWT
  ├─ filter by userId & date range
  ├─ SQL aggregations:
  │  ├─ EXTRACT(MONTH FROM date)
  │  ├─ SUM(amount) per month
  │  └─ COUNT(*) per month
  └─ return array of monthly data
```

## Database Relationships

```
Users Table (1)
  │
  └──────── hasMany ────────────┐
                                 │
                          (Many) Expenses Table
```

### Example:
```
User: John (id: uuid-001)
  │
  ├─ Expense: Lunch (userId: uuid-001)
  ├─ Expense: Gas (userId: uuid-001)
  └─ Expense: Movies (userId: uuid-001)

User: Jane (id: uuid-002)
  │
  └─ Expense: Coffee (userId: uuid-002)
```

### Cascade Delete:
```
DELETE User uuid-001
  ↓
PostgreSQL FOREIGN KEY constraint
  ↓
Automatically DELETE all expenses where userId = uuid-001
  ↓
Result: John's account & all expenses deleted
        Jane's account & expenses unaffected
```

## Authentication Flow

```
┌──────────────────────────────────────┐
│ User enters credentials              │
└──────────────┬───────────────────────┘
               ↓
┌──────────────────────────────────────┐
│ Frontend POST /auth/login             │
└──────────────┬───────────────────────┘
               ↓
┌──────────────────────────────────────┐
│ Backend validates credentials         │
│ (User.findOne + comparePassword)      │
└──────────────┬───────────────────────┘
               ↓
┌──────────────────────────────────────┐
│ Generate JWT Token                   │
│ Header: {alg: HS256, typ: JWT}       │
│ Payload: {userId, exp}               │
│ Signature: HMAC-SHA256               │
└──────────────┬───────────────────────┘
               ↓
┌──────────────────────────────────────┐
│ Return token to frontend             │
└──────────────┬───────────────────────┘
               ↓
┌──────────────────────────────────────┐
│ Frontend stores token                │
└──────────────┬───────────────────────┘
               ↓
┌──────────────────────────────────────┐
│ For each request:                    │
│ Include: Authorization: Bearer TOKEN  │
└──────────────┬───────────────────────┘
               ↓
┌──────────────────────────────────────┐
│ Backend middleware verifies token     │
│ (jwt.verify with JWT_SECRET)         │
└──────────────┬───────────────────────┘
               ↓
       ✓ Authorized
           ↓
    Process request
```

## Query Examples

### User Registration (SQL)
```sql
INSERT INTO users (id, name, email, password, "createdAt", "updatedAt")
VALUES (
  gen_random_uuid(),
  'John Doe',
  'john@example.com',
  '$2a$10$hashedpassword...',
  NOW(),
  NOW()
);
```

### Add Expense (SQL)
```sql
INSERT INTO expenses (id, "userId", description, amount, category, date, "createdAt", "updatedAt")
VALUES (
  gen_random_uuid(),
  'user-uuid-001',
  'Lunch at restaurant',
  25.50,
  'Food',
  NOW(),
  NOW(),
  NOW()
);
```

### Get Category Stats (SQL)
```sql
SELECT 
  category,
  SUM(amount) as total,
  COUNT(*) as count
FROM expenses
WHERE "userId" = 'user-uuid-001'
  AND date >= '2024-01-01'
  AND date <= '2024-01-31'
GROUP BY category
ORDER BY total DESC;
```

### Get Monthly Trends (SQL)
```sql
SELECT 
  EXTRACT(MONTH FROM date) as month,
  SUM(amount) as total,
  COUNT(*) as count
FROM expenses
WHERE "userId" = 'user-uuid-001'
  AND date >= '2024-01-01'
  AND date <= '2024-12-31'
GROUP BY EXTRACT(MONTH FROM date)
ORDER BY month ASC;
```

## Performance Characteristics

```
Operations               Response Time      Notes
─────────────────────────────────────────────────────
User Registration        100-150ms          Includes password hashing
User Login              80-120ms           Includes password comparison
Create Expense          50-100ms           Single INSERT
List Expenses (50)      50-150ms           Single SELECT
List Expenses (1000)    100-300ms          Might need pagination
Get Category Stats      100-300ms          GROUP BY aggregation
Get Monthly Trends      100-500ms          Complex aggregation
Delete Expense          50-100ms           Single DELETE + CASCADE
Database Sync (first)   1-2 seconds        Table creation
```

## Error Handling

```
Request
  ↓
Middleware Layer
  ├─ CORS check
  └─ Body parsing
  ↓
Validation Layer
  ├─ Email format
  ├─ Password strength
  ├─ Amount decimal
  └─ Category enum
  ↓
Auth Middleware
  ├─ JWT present?
  ├─ JWT valid?
  └─ Token expired?
  ↓
Database Operation
  ├─ Connection OK?
  ├─ Record exists?
  └─ Foreign key valid?
  ↓
Success ✓ → Return 200/201 + Data
    or
Error ✗ → Return 400/401/404/500 + Error Message
```

## Deployment Considerations

```
Development                Production
─────────────────────────────────────────────
localhost:5432       →  RDS/Cloud DB
.env file            →  Environment variables
SQLite logs          →  CloudWatch/Logging
Single connection    →  Connection pool
Random JWT secret    →  Strong secret
Debug mode           →  Production mode
SQLite in memory     →  Persistent PostgreSQL
```

---

This architecture provides:
- ✅ Clean separation of concerns
- ✅ Scalable database design
- ✅ Secure authentication
- ✅ Efficient queries with Sequelize
- ✅ PostgreSQL reliability
- ✅ ACID compliance
- ✅ Foreign key integrity
- ✅ Easy to maintain and extend
