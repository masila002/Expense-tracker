# Database Schema

## Collections

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed with bcrypt),
  createdAt: Date
}
```

### Expenses Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (references User),
  description: String,
  amount: Number (decimal),
  category: String (enum: ['Food', 'Transportation', 'Entertainment', 'Utilities', 'Healthcare', 'Shopping', 'Other']),
  date: Date,
  createdAt: Date
}
```

## Indexes

- Users: `email` (unique)
- Expenses: `userId`, `date`, `category`

## Relationships

- One User has many Expenses
- Each Expense belongs to one User
