# PostgreSQL Conversion - Verification Checklist ✅

Complete this checklist after converting to PostgreSQL to ensure everything is working properly.

## Pre-Setup

- [ ] PostgreSQL installed on your machine
- [ ] Node.js v14+ installed
- [ ] Project files cloned/downloaded
- [ ] Terminal/CMD ready

## Step 1: PostgreSQL Setup

### Installation
- [ ] PostgreSQL installed successfully
  - Windows: `psql --version` works in CMD
  - macOS: `brew services list | grep postgres` shows running
  - Linux: `sudo systemctl status postgresql` shows active

### Database Creation
- [ ] Created database `expense_tracker`
  ```bash
  psql -U postgres -c "CREATE DATABASE expense_tracker;"
  ```
- [ ] Created user `expense_user` with password
  ```bash
  psql -U postgres -c "CREATE USER expense_user WITH PASSWORD 'your_password';"
  ```
- [ ] Granted privileges
  ```bash
  psql -U postgres -c "GRANT ALL PRIVILEGES ON DATABASE expense_tracker TO expense_user;"
  ```
- [ ] Can connect with new user
  ```bash
  psql -U expense_user -d expense_tracker -h localhost
  ```

## Step 2: Environment Configuration

- [ ] Created `server/.env` from `server/.env.example`
- [ ] Set `DB_HOST=localhost`
- [ ] Set `DB_PORT=5432`
- [ ] Set `DB_NAME=expense_tracker`
- [ ] Set `DB_USER=expense_user`
- [ ] Set `DB_PASSWORD=<your_password>`
- [ ] Set `JWT_SECRET=<strong_secret>`
- [ ] Set `PORT=5000`
- [ ] Set `NODE_ENV=development`

## Step 3: Dependencies

- [ ] Navigated to `server/` directory
- [ ] Ran `npm install`
  ```bash
  cd server
  npm install
  ```
- [ ] No errors during installation
- [ ] `node_modules/` folder created
- [ ] `package-lock.json` exists

## Step 4: Database Initialization

- [ ] Started server for first time: `npm run dev`
- [ ] No connection errors in console
- [ ] Server message shows: "PostgreSQL connected"
- [ ] Tables created automatically:
  ```bash
  psql -U expense_user -d expense_tracker -h localhost
  \dt  # Should show "users" and "expenses" tables
  \q
  ```

## Step 5: API Testing

### Authentication Endpoints
- [ ] POST `/api/auth/register` works
  - Create test user with valid email/password
  - Returns JWT token
  - HTTP 201 status

- [ ] POST `/api/auth/login` works
  - Login with test credentials
  - Returns JWT token
  - HTTP 200 status

- [ ] POST `/api/auth/profile` works
  - Send Authorization header with JWT
  - Returns user data without password
  - HTTP 200 status

### Expense Endpoints
- [ ] POST `/api/expenses` works
  - Create expense with valid data
  - Returns created expense with ID
  - HTTP 201 status

- [ ] GET `/api/expenses` works
  - Returns list of user's expenses
  - Date filtering works (if implemented)
  - HTTP 200 status

- [ ] GET `/api/expenses/:id` works
  - Returns specific expense
  - HTTP 200 status

- [ ] PUT `/api/expenses/:id` works
  - Update expense data
  - Returns updated expense
  - HTTP 200 status

- [ ] DELETE `/api/expenses/:id` works
  - Deletes expense from database
  - HTTP 204 status

### Report Endpoints
- [ ] GET `/api/reports/summary` works
  - Returns total, count, average
  - Numbers are correct
  - HTTP 200 status

- [ ] GET `/api/reports/category-stats` works
  - Returns breakdown by category
  - All categories present
  - HTTP 200 status

- [ ] GET `/api/reports/monthly-trend` works
  - Returns data by month
  - Months in correct order
  - HTTP 200 status

## Step 6: Frontend Integration

- [ ] Started frontend: `npm run start` (in `client/` directory)
- [ ] Login page loads
- [ ] Can register new account
- [ ] Can login with credentials
- [ ] Dashboard displays after login
- [ ] Can add new expense
- [ ] Expenses appear in list
- [ ] Charts render correctly
- [ ] Reports page shows data
- [ ] Can filter expenses by date
- [ ] Can delete expense
- [ ] Navigation works smoothly

## Step 7: Database Verification

### Table Structure
- [ ] `users` table exists with columns:
  - `id` (UUID, primary key)
  - `name` (VARCHAR)
  - `email` (VARCHAR, unique)
  - `password` (VARCHAR)
  - `createdAt` (TIMESTAMP)
  - `updatedAt` (TIMESTAMP)

- [ ] `expenses` table exists with columns:
  - `id` (UUID, primary key)
  - `userId` (UUID, foreign key)
  - `description` (VARCHAR)
  - `amount` (DECIMAL)
  - `category` (VARCHAR)
  - `date` (TIMESTAMP)
  - `createdAt` (TIMESTAMP)
  - `updatedAt` (TIMESTAMP)

### Data Persistence
- [ ] Add 5+ expenses with different categories
- [ ] Stop and restart server
- [ ] Expenses still appear (data persisted)
- [ ] No duplicate expenses

### Relationships
- [ ] Delete a user
- [ ] All their expenses also deleted (CASCADE)

## Step 8: Performance Check

- [ ] Server responds quickly (<100ms typically)
- [ ] No console errors during normal operation
- [ ] Database queries complete in <500ms
- [ ] Memory usage stable (no leaks)

## Step 9: Documentation Review

- [ ] Read `README.md` for overview
- [ ] Read `POSTGRESQL_SETUP.md` for setup details
- [ ] Read `MIGRATION_GUIDE.md` for MongoDB→PostgreSQL changes
- [ ] Read `SEQUELIZE_CHEATSHEET.md` for code examples
- [ ] Understand model associations
- [ ] Understand query patterns

## Optional: Advanced Verification

- [ ] Enable query logging in `server/src/models/index.js`
  - Uncomment `logging: console.log`
  - See SQL queries executing
  - Understand query optimization

- [ ] Backup database
  ```bash
  pg_dump -U expense_user -d expense_tracker > backup.sql
  ```

- [ ] Test backup restore
  ```bash
  psql -U expense_user -d expense_tracker < backup.sql
  ```

- [ ] Check indexes exist
  ```bash
  psql -U expense_user -d expense_tracker
  \d+ expenses;  # View indexes
  ```

- [ ] Run stress test
  - Add 1000+ expenses
  - Check report performance
  - Verify data integrity

## Troubleshooting Steps

If something doesn't work:

1. **PostgreSQL Connection Issues**
   - [ ] PostgreSQL service running: `pg_isready -h localhost -p 5432`
   - [ ] Check .env credentials match database user
   - [ ] Verify port 5432 not blocked by firewall

2. **Server Won't Start**
   - [ ] Check `npm install` completed successfully
   - [ ] Check `.env` file exists and readable
   - [ ] Check `server/src/` has all required files
   - [ ] Check Node.js version: `node --version` (v14+)

3. **Login Fails**
   - [ ] Check user created in database
   - [ ] Check password hashing works
   - [ ] Check JWT_SECRET in .env is set

4. **Expenses Not Saving**
   - [ ] Check `expenses` table exists: `psql -U expense_user -d expense_tracker -c "\dt"`
   - [ ] Check `userId` matches existing user
   - [ ] Check amount is valid decimal number
   - [ ] Check category is valid enum value

5. **Reports Show Wrong Data**
   - [ ] Check expenses table has data
   - [ ] Check date format is correct (ISO 8601)
   - [ ] Check SQL aggregation query in console logs

## Completion

✅ **All items checked?** 

Your PostgreSQL migration is complete and fully functional!

### Summary
- **Database**: PostgreSQL (expense_tracker)
- **Backend**: Node.js + Express + Sequelize
- **Frontend**: React (unchanged)
- **ORM**: Sequelize v6.35
- **Driver**: pg v8.10
- **Status**: ✅ Production Ready

### Next Steps
1. Set up git repository (if not already)
2. Configure CI/CD pipeline (if needed)
3. Deploy to production
4. Set up monitoring and logging
5. Regular database backups

---

**Document Version**: 1.0  
**Last Updated**: 2024  
**Status**: Complete Migration
