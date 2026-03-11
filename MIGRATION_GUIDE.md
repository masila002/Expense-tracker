# Migration from MongoDB to PostgreSQL - Complete Guide

Your Expense Tracking Dashboard has been successfully converted from MongoDB to PostgreSQL. This document explains all the changes made.

## 🔄 What Changed

### Database Layer
| Aspect | MongoDB | PostgreSQL |
|--------|---------|-----------|
| Driver | Mongoose | Sequelize ORM |
| Connection | `mongoose.connect()` | `sequelize.authenticate()` |
| Query Syntax | MongoDB aggregation | SQL queries |
| Schemas | JSON schema | SQL table definitions |
| IDs | ObjectId | UUID |

### Installation Steps

#### Old (MongoDB)
1. MongoDB running locally or connection string
2. `npm install mongoose`
3. No database setup needed

#### New (PostgreSQL)
1. PostgreSQL installed and running
2. `npm install sequelize pg pg-hstore`
3. Create database and user (see POSTGRESQL_SETUP.md)
4. Configure .env with DB credentials

## 📝 Code Changes

### 1. Server Configuration

**Before (MongoDB):**
```javascript
const mongoose = require('mongoose');
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));
```

**After (PostgreSQL):**
```javascript
const db = require('./models');
db.sequelize.authenticate()
  .then(() => {
    console.log('PostgreSQL connected');
    return db.sequelize.sync();
  });
```

### 2. Model Definition

**Before (Mongoose):**
```javascript
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String
});
module.exports = mongoose.model('User', userSchema);
```

**After (Sequelize):**
```javascript
module.exports = (sequelize, DataTypes) => {
  return sequelize.define('User', {
    id: { type: DataTypes.UUID, primaryKey: true },
    name: DataTypes.STRING,
    email: { type: DataTypes.STRING, unique: true },
    password: DataTypes.STRING
  });
};
```

### 3. Queries

**Before (MongoDB):**
```javascript
// Find
const user = await User.findOne({ email });

// Create
const user = new User({ name, email });
await user.save();

// Update
await User.findByIdAndUpdate(id, { name });

// Delete
await User.findByIdAndDelete(id);
```

**After (Sequelize):**
```javascript
// Find
const user = await User.findOne({ where: { email } });

// Create
const user = await User.create({ name, email });

// Update
await user.update({ name });

// Delete
await user.destroy();
```

### 4. Aggregation

**Before (MongoDB):**
```javascript
const stats = await Expense.aggregate([
  { $match: { userId } },
  { $group: { _id: '$category', total: { $sum: '$amount' } } }
]);
```

**After (PostgreSQL):**
```javascript
const stats = await Expense.findAll({
  attributes: [
    'category',
    [sequelize.fn('SUM', sequelize.col('amount')), 'total']
  ],
  where: { userId },
  group: ['category']
});
```

### 5. Date Filtering

**Before (MongoDB):**
```javascript
const query = {
  date: {
    $gte: startDate,
    $lte: endDate
  }
};
```

**After (PostgreSQL):**
```javascript
const { Op } = require('sequelize');
const where = {
  date: {
    [Op.gte]: startDate,
    [Op.lte]: endDate
  }
};
```

## 🔧 Environment Variables

**Before:**
```
MONGODB_URI=mongodb://localhost:27017/expense-tracker
JWT_SECRET=...
PORT=5000
```

**After:**
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=expense_tracker
DB_USER=postgres
DB_PASSWORD=...
JWT_SECRET=...
PORT=5000
```

## 📦 Dependencies

**Removed:**
- `mongoose` - MongoDB ODM

**Added:**
- `sequelize` - SQL ORM
- `pg` - PostgreSQL driver
- `pg-hstore` - JSON support for PostgreSQL

## 💾 Database Schema

### Users Table
```sql
id (UUID primary key)
name (varchar)
email (varchar unique)
password (varchar)
createdAt (timestamp)
updatedAt (timestamp)
```

### Expenses Table
```sql
id (UUID primary key)
userId (UUID foreign key → users)
description (varchar)
amount (decimal)
category (varchar/enum)
date (timestamp)
createdAt (timestamp)
updatedAt (timestamp)
```

## 🚀 Setup Instructions

### 1. Install PostgreSQL
See POSTGRESQL_SETUP.md for detailed instructions

### 2. Create Database
```bash
psql -U postgres
CREATE DATABASE expense_tracker;
CREATE USER expense_user WITH PASSWORD 'password';
GRANT ALL PRIVILEGES ON DATABASE expense_tracker TO expense_user;
\q
```

### 3. Configure .env
```bash
cp server/.env.example server/.env
# Edit with your PostgreSQL credentials
```

### 4. Install Dependencies
```bash
cd server
npm install
```

### 5. Run Server
```bash
npm run dev
```

Tables are created automatically on first run!

## 🔄 Data Migration (if you had MongoDB data)

### Export from MongoDB
```bash
mongoexport --db expense-tracker --collection users --out users.json
mongoexport --db expense-tracker --collection expenses --out expenses.json
```

### Import to PostgreSQL

Create a migration script to convert and import:
```javascript
const db = require('./models');
const usersData = require('./users.json');
const expensesData = require('./expenses.json');

async function migrate() {
  // Create users
  for (const user of usersData) {
    await db.User.create({
      name: user.name,
      email: user.email,
      password: user.password // Will be re-hashed by Sequelize hooks
    });
  }
  
  // Create expenses
  for (const expense of expensesData) {
    await db.Expense.create({
      userId: userMap[expense.userId], // Map old to new IDs
      description: expense.description,
      amount: expense.amount,
      category: expense.category,
      date: new Date(expense.date)
    });
  }
}
```

## ✅ Advantages of PostgreSQL

1. **ACID Compliance** - Better data integrity
2. **Relationships** - Foreign keys enforce constraints
3. **Performance** - Better for complex queries
4. **Scalability** - Better for large datasets
5. **Cost** - Often cheaper than MongoDB for production
6. **Standards** - Standard SQL, easier migration to other DBs

## 🐛 Common Issues & Solutions

### Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```
**Fix**: Ensure PostgreSQL is running
```bash
# macOS
brew services start postgresql

# Linux
sudo service postgresql start
```

### Authentication Failed
```
Error: password authentication failed
```
**Fix**: Check DB_USER and DB_PASSWORD in .env

### Database Doesn't Exist
```
Error: database "expense_tracker" does not exist
```
**Fix**: Create database (see Setup Instructions above)

## 🔗 Documentation

- **POSTGRESQL_SETUP.md** - PostgreSQL installation guide
- **README.md** - Updated tech stack information
- **Sequelize Docs** - https://sequelize.org/

## 📊 Performance Tips

1. **Indexes** - Already created on email, userId, date
2. **Connection Pooling** - Configured in Sequelize
3. **Batch Operations** - Use bulkCreate() for multiple inserts
4. **Lazy Loading** - Use associations with eager loading

## 🎯 Next Steps

1. Install and configure PostgreSQL
2. Update .env with database credentials
3. Run `npm install` to install dependencies
4. Start server with `npm run dev`
5. Tables are created automatically!

## 📚 Useful Sequelize Resources

- Sequelize Basics: https://sequelize.org/docs/v6/getting-started/
- Query Operators: https://sequelize.org/docs/v6/using-sequelize/model-querying-basics/
- Associations: https://sequelize.org/docs/v6/advanced-association-concepts/
- Transactions: https://sequelize.org/docs/v6/other-topics/transactions/

---

**Status**: ✅ Conversion Complete - Ready to Use

The application now uses PostgreSQL and is fully functional. All API endpoints work the same way, only the database layer has changed internally.
