const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const expenseRoutes = require('./routes/expenses');
const reportRoutes = require('./routes/reports');
const db = require('./models');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
db.sequelize.authenticate()
  .then(() => {
    console.log('PostgreSQL connected successfully');
    return db.sequelize.sync({ alter: false });
  })
  .then(() => {
    console.log('Database synchronized');
  })
  .catch(err => console.log('Database connection error:', err));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/expenses', expenseRoutes);
app.use('/api/reports', reportRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
