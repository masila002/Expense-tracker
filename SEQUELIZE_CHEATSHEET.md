# Sequelize Cheatsheet - Quick Reference

Quick reference for common Sequelize operations used in this project.

## Finding Records

```javascript
// Find one
const user = await User.findOne({ where: { email: 'test@test.com' } });

// Find by primary key
const user = await User.findByPk(id);

// Find all
const expenses = await Expense.findAll({ where: { userId } });

// Find with filtering
const expenses = await Expense.findAll({
  where: { 
    userId,
    date: { [Op.gte]: startDate, [Op.lte]: endDate }
  },
  order: [['date', 'DESC']],
  limit: 10
});
```

## Creating Records

```javascript
// Create one
const user = await User.create({
  name: 'John',
  email: 'john@test.com',
  password: hashedPassword
});

// Bulk create
const expenses = await Expense.bulkCreate([
  { userId, amount: 10, category: 'Food' },
  { userId, amount: 20, category: 'Transport' }
]);
```

## Updating Records

```javascript
// Update one
await user.update({ name: 'Jane' });

// Update multiple
await Expense.update(
  { category: 'Food' },
  { where: { userId, category: 'Eating' } }
);

// Update with increment
await user.increment('expense_count', { by: 1 });
```

## Deleting Records

```javascript
// Delete one
await expense.destroy();

// Delete multiple
await Expense.destroy({
  where: { userId, date: { [Op.lt]: oldDate } }
});
```

## Aggregations

```javascript
// Count
const count = await Expense.count({ where: { userId } });

// Sum
const total = await Expense.findAll({
  attributes: [[sequelize.fn('SUM', sequelize.col('amount')), 'total']],
  where: { userId },
  raw: true
});

// Group by
const byCategory = await Expense.findAll({
  attributes: [
    'category',
    [sequelize.fn('SUM', sequelize.col('amount')), 'total'],
    [sequelize.fn('COUNT', sequelize.col('id')), 'count']
  ],
  where: { userId },
  group: ['category'],
  raw: true
});

// Month extraction
const byMonth = await Expense.findAll({
  attributes: [
    [sequelize.literal("EXTRACT(MONTH FROM \"date\")"), 'month'],
    [sequelize.fn('SUM', sequelize.col('amount')), 'total']
  ],
  where: { userId },
  group: [sequelize.literal("EXTRACT(MONTH FROM \"date\")")],
  raw: true,
  order: [[sequelize.literal("EXTRACT(MONTH FROM \"date\")"), 'ASC']]
});
```

## Operators (Op)

```javascript
const { Op } = require('sequelize');

// Comparison
[Op.eq]: value           // Equal
[Op.ne]: value           // Not equal
[Op.gte]: value          // Greater than or equal
[Op.gt]: value           // Greater than
[Op.lte]: value          // Less than or equal
[Op.lt]: value           // Less than

// Range
[Op.between]: [a, b]     // Between a and b

// String
[Op.like]: '%text%'      // Contains (case sensitive)
[Op.iLike]: '%text%'     // Contains (case insensitive)

// Logic
[Op.or]: [...]           // OR
[Op.and]: [...]          // AND

// In array
[Op.in]: [1, 2, 3]       // IN (1, 2, 3)
[Op.notIn]: [1, 2, 3]    // NOT IN (1, 2, 3)

// Null
[Op.is]: null            // IS NULL
[Op.not]: null           // IS NOT NULL
```

## Examples from This Project

### Get user expenses in date range
```javascript
const expenses = await Expense.findAll({
  where: {
    userId,
    date: {
      [Op.gte]: startDate,
      [Op.lte]: endDate
    }
  },
  order: [['date', 'DESC']]
});
```

### Get expenses by category with totals
```javascript
const categoryStats = await Expense.findAll({
  attributes: [
    'category',
    [sequelize.fn('SUM', sequelize.col('amount')), 'total']
  ],
  where: { userId },
  group: ['category'],
  raw: true
});
```

### Get monthly expense trends
```javascript
const monthlyTrends = await Expense.findAll({
  attributes: [
    [sequelize.literal("EXTRACT(MONTH FROM \"date\")"), 'month'],
    [sequelize.fn('SUM', sequelize.col('amount')), 'total']
  ],
  where: { 
    userId,
    date: { [Op.gte]: startDate, [Op.lte]: endDate }
  },
  group: [sequelize.literal("EXTRACT(MONTH FROM \"date\")")],
  order: [[sequelize.literal("EXTRACT(MONTH FROM \"date\")"), 'ASC']],
  raw: true
});
```

### Hash password before save
```javascript
User.beforeCreate(async (user) => {
  user.password = await bcrypt.hash(user.password, 10);
});

User.beforeUpdate(async (user) => {
  if (user.changed('password')) {
    user.password = await bcrypt.hash(user.password, 10);
  }
});
```

### Add method to model
```javascript
User.prototype.comparePassword = async function(password) {
  return bcrypt.compare(password, this.password);
};
```

## Transactions

```javascript
const transaction = await sequelize.transaction();

try {
  await User.create({ name: 'John' }, { transaction });
  await Expense.create({ userId, amount: 100 }, { transaction });
  await transaction.commit();
} catch (error) {
  await transaction.rollback();
  throw error;
}
```

## Associations

```javascript
// One to Many
User.hasMany(Expense);
Expense.belongsTo(User);

// Accessing related data
const user = await User.findByPk(id, {
  include: Expense  // Eager load
});

// Create related
const expense = await user.createExpense({ amount: 50 });

// Get related
const expenses = await user.getExpenses();
```

## Logging Queries

```javascript
// Enable SQL logging in models/index.js
const sequelize = new Sequelize({
  ...config,
  logging: console.log  // Shows SQL queries
});
```

## Common Errors & Fixes

### "where is not a function"
```javascript
// Wrong - where is an object, not a method
const user = await User.where({ email }).first();

// Correct
const user = await User.findOne({ where: { email } });
```

### "Cannot read property 'email' of null"
```javascript
// User doesn't exist
const user = await User.findOne({ where: { email } });
if (!user) {
  return res.status(404).json({ error: 'User not found' });
}
```

### "password is not defined"
```javascript
// Wrong - password excluded from query
const user = await User.findOne({
  where: { email },
  attributes: { exclude: ['password'] }
});

// Correct - include password for comparison
const user = await User.findOne({ where: { email } });
const match = await user.comparePassword(password);
```

## Performance Tips

1. **Always use where clause** - Avoid loading all records
2. **Select specific attributes** - Don't fetch unnecessary columns
3. **Use raw: true** - For aggregations, returns plain objects
4. **Eager load** - Use include to avoid N+1 queries
5. **Indexes** - Email, userId, date are indexed

## Testing

```javascript
// Reset database for tests
beforeEach(async () => {
  await sequelize.sync({ force: true });
});

// Create test data
const testUser = await User.create({
  name: 'Test',
  email: 'test@test.com',
  password: 'hashedPassword'
});
```

---

For more info: https://sequelize.org/docs/v6/
