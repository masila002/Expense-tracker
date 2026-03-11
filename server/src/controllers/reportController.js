const db = require('../models');
const { Op, QueryTypes } = require('sequelize');

const Expense = db.Expense;

exports.getSummary = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    let where = { userId: req.user.userId };

    if (startDate || endDate) {
      where.date = {};
      if (startDate) where.date[Op.gte] = new Date(startDate);
      if (endDate) where.date[Op.lte] = new Date(endDate);
    }

    const expenses = await Expense.findAll({ where });
    const totalExpenses = expenses.reduce((sum, exp) => sum + parseFloat(exp.amount), 0);

    const categoryBreakdown = {};
    expenses.forEach((exp) => {
      if (!categoryBreakdown[exp.category]) {
        categoryBreakdown[exp.category] = 0;
      }
      categoryBreakdown[exp.category] += parseFloat(exp.amount);
    });

    const categoryBreakdownArray = Object.entries(categoryBreakdown).map(([category, amount]) => ({
      category,
      amount,
    }));

    res.json({
      totalExpenses,
      expenseCount: expenses.length,
      categoryBreakdown: categoryBreakdownArray,
      dateRange: { startDate, endDate },
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getCategoryStats = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    let query = `
      SELECT 
        category as "_id",
        SUM(amount::numeric) as total,
        COUNT(*) as count
      FROM expenses
      WHERE "userId" = :userId
    `;
    let params = { userId: req.user.userId };

    if (startDate) {
      query += ` AND "date" >= :startDate`;
      params.startDate = new Date(startDate);
    }
    if (endDate) {
      query += ` AND "date" <= :endDate`;
      params.endDate = new Date(endDate);
    }

    query += ` GROUP BY category ORDER BY total DESC`;

    const stats = await db.sequelize.query(query, { 
      replacements: params,
      type: QueryTypes.SELECT 
    });

    const formattedStats = stats.map((stat) => ({
      _id: stat._id,
      total: parseFloat(stat.total),
      count: parseInt(stat.count),
    }));

    res.json(formattedStats);
  } catch (error) {
    console.error('Category stats error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getMonthlyTrend = async (req, res) => {
  try {
    const { year } = req.query;
    const queryYear = year ? parseInt(year) : new Date().getFullYear();

    const startOfYear = new Date(queryYear, 0, 1);
    const endOfYear = new Date(queryYear, 11, 31);

    const query = `
      SELECT 
        EXTRACT(MONTH FROM "date")::int as "_id",
        SUM(amount::numeric) as total,
        COUNT(*) as count
      FROM expenses
      WHERE "userId" = :userId
        AND "date" >= :startDate
        AND "date" <= :endDate
      GROUP BY EXTRACT(MONTH FROM "date")
      ORDER BY "_id" ASC
    `;

    const trends = await db.sequelize.query(query, { 
      replacements: {
        userId: req.user.userId,
        startDate: startOfYear,
        endDate: endOfYear
      },
      type: QueryTypes.SELECT 
    });

    const formattedTrends = trends.map((trend) => ({
      _id: parseInt(trend._id),
      total: parseFloat(trend.total),
      count: parseInt(trend.count),
    }));

    res.json(formattedTrends);
  } catch (error) {
    console.error('Monthly trend error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
