const db = require('../models');
const { Op } = require('sequelize');

const Expense = db.Expense;

exports.createExpense = async (req, res) => {
  try {
    const { description, amount, category, date } = req.body;

    if (!description || !amount) {
      return res.status(400).json({ message: 'Description and amount are required' });
    }

    const expense = await Expense.create({
      userId: req.user.userId,
      description,
      amount: parseFloat(amount),
      category: category || 'Other',
      date: date ? new Date(date) : new Date(),
    });

    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getExpenses = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    let where = { userId: req.user.userId };

    if (startDate || endDate) {
      where.date = {};
      if (startDate) where.date[Op.gte] = new Date(startDate);
      if (endDate) where.date[Op.lte] = new Date(endDate);
    }

    const expenses = await Expense.findAll({
      where,
      order: [['date', 'DESC']],
    });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getExpenseById = async (req, res) => {
  try {
    const expense = await Expense.findOne({
      where: {
        id: req.params.id,
        userId: req.user.userId,
      },
    });

    if (!expense) {
      return res.status(404).json({ message: 'Expense not found' });
    }

    res.json(expense);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.updateExpense = async (req, res) => {
  try {
    const { description, amount, category, date } = req.body;

    const expense = await Expense.findOne({
      where: {
        id: req.params.id,
        userId: req.user.userId,
      },
    });

    if (!expense) {
      return res.status(404).json({ message: 'Expense not found' });
    }

    await expense.update({
      description,
      amount: parseFloat(amount),
      category,
      date: date ? new Date(date) : expense.date,
    });

    res.json(expense);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findOne({
      where: {
        id: req.params.id,
        userId: req.user.userId,
      },
    });

    if (!expense) {
      return res.status(404).json({ message: 'Expense not found' });
    }

    await expense.destroy();
    res.json({ message: 'Expense deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
