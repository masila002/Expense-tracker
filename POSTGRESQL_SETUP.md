# PostgreSQL Setup Guide

This project has been converted from MongoDB to PostgreSQL using Sequelize ORM.

## 🚀 PostgreSQL Installation

### Windows
1. Download PostgreSQL from: https://www.postgresql.org/download/windows/
2. Run the installer
3. Remember your password for the `postgres` user
4. Keep default port: 5432

### macOS
```bash
# Using Homebrew
brew install postgresql
brew services start postgresql
```

### Linux (Ubuntu/Debian)
```bash
sudo apt-get install postgresql postgresql-contrib
sudo service postgresql start
```

## 🔧 Database Setup

### 1. Create Database and User

```bash
# Connect to PostgreSQL
psql -U postgres

# In psql prompt, run these commands:
CREATE DATABASE expense_tracker;
CREATE USER expense_user WITH PASSWORD 'your_password_here';
ALTER ROLE expense_user SET client_encoding TO 'utf8';
ALTER ROLE expense_user SET default_transaction_isolation TO 'read committed';
ALTER ROLE expense_user SET default_transaction_deferrable TO on;
ALTER ROLE expense_user SET default_transaction_read_only TO off;
GRANT ALL PRIVILEGES ON DATABASE expense_tracker TO expense_user;
\q
```

### 2. Configure `.env` File

Copy `.env.example` to `.env`:
```bash
cp server/.env.example server/.env
```

Edit `server/.env`:
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=expense_tracker
DB_USER=expense_user
DB_PASSWORD=your_password_here
JWT_SECRET=your_jwt_secret_key_here
PORT=5000
NODE_ENV=development
```

## 📦 Install Dependencies

```bash
cd server
npm install
```

This will install:
- `sequelize` - ORM for PostgreSQL
- `pg` - PostgreSQL driver
- `pg-hstore` - JSON support

## 🚀 Run the Project

```bash
# In server directory
npm run dev
```

The server will automatically create tables on first run using Sequelize sync.

## 📊 Verify Database

### Using psql
```bash
# Connect to database
psql -U expense_user -d expense_tracker

# List tables
\dt

# View users table
SELECT * FROM users;

# View expenses table
SELECT * FROM expenses;

# Exit
\q
```

### Using pgAdmin (GUI)
1. Download pgAdmin: https://www.pgadmin.org/download/
2. Open pgAdmin
3. Add new server with credentials
4. Browse database in GUI

## 🔄 Schema Details

### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR NOT NULL,
  email VARCHAR NOT NULL UNIQUE,
  password VARCHAR NOT NULL,
  "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
```

### Expenses Table
```sql
CREATE TABLE expenses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "userId" UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  description VARCHAR NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  category VARCHAR DEFAULT 'Other',
  date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_expenses_userId ON expenses("userId");
CREATE INDEX idx_expenses_date ON expenses(date);
```

## 🐛 Troubleshooting

### Connection Refused
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```
**Solution**: Make sure PostgreSQL is running
```bash
# macOS
brew services start postgresql

# Linux
sudo service postgresql start

# Windows
# Start PostgreSQL service from Services app
```

### Authentication Failed
```
Error: role "expense_user" does not exist
```
**Solution**: Verify user was created and credentials in `.env` are correct

### Database Not Found
```
Error: database "expense_tracker" does not exist
```
**Solution**: Create database using psql (see "Create Database and User" above)

### Port Already in Use
```
Error: listen EADDRINUSE :::5432
```
**Solution**: Change DB_PORT in `.env` or stop other PostgreSQL instances

## 🎯 Common Commands

### Check PostgreSQL Status
```bash
# macOS
brew services list | grep postgres

# Linux
sudo service postgresql status

# Windows
# Check Services app for PostgreSQL
```

### Reset Database (WARNING: Deletes all data)
```bash
# Connect to postgres database
psql -U postgres

# Drop and recreate
DROP DATABASE expense_tracker;
CREATE DATABASE expense_tracker;
GRANT ALL PRIVILEGES ON DATABASE expense_tracker TO expense_user;
\q
```

### Backup Database
```bash
pg_dump -U expense_user -d expense_tracker > backup.sql
```

### Restore Database
```bash
psql -U expense_user -d expense_tracker < backup.sql
```

## 📚 Resources

- Sequelize Documentation: https://sequelize.org/
- PostgreSQL Documentation: https://www.postgresql.org/docs/
- Sequelize Associations: https://sequelize.org/docs/v6/advanced-association-concepts/

## ✅ Verification Checklist

- [ ] PostgreSQL installed and running
- [ ] Database `expense_tracker` created
- [ ] User `expense_user` created
- [ ] `.env` file configured
- [ ] Dependencies installed (`npm install`)
- [ ] Server starts without errors (`npm run dev`)
- [ ] Can connect to database via psql
- [ ] Tables created automatically

## 🎉 You're Ready!

Once all items are checked, your PostgreSQL setup is complete. The application will handle table creation automatically on first run.
