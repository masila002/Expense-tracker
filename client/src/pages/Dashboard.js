import React, { useState, useEffect } from 'react';
import { Bar, Pie, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import './Dashboard.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

function Dashboard({ token }) {
  const [summary, setSummary] = useState(null);
  const [categoryStats, setCategoryStats] = useState(null);
  const [monthlyTrend, setMonthlyTrend] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dateRange, setDateRange] = useState({
    startDate: '',
    endDate: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async (startDate = '', endDate = '') => {
    setLoading(true);
    setError('');

    try {
      const params = new URLSearchParams();
      if (startDate) params.append('startDate', startDate);
      if (endDate) params.append('endDate', endDate);

      const [summaryRes, statsRes, trendRes] = await Promise.all([
        fetch(`/api/reports/summary?${params}`, {
          headers: { 'Authorization': `Bearer ${token}` },
        }),
        fetch(`/api/reports/category-stats?${params}`, {
          headers: { 'Authorization': `Bearer ${token}` },
        }),
        fetch(`/api/reports/monthly-trend`, {
          headers: { 'Authorization': `Bearer ${token}` },
        }),
      ]);

      if (!summaryRes.ok || !statsRes.ok || !trendRes.ok) {
        throw new Error('Failed to fetch data');
      }

      const summaryData = await summaryRes.json();
      const statsData = await statsRes.json();
      const trendData = await trendRes.json();

      setSummary(summaryData);
      setCategoryStats(statsData);
      setMonthlyTrend(trendData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setDateRange({ ...dateRange, [name]: value });
  };

  const handleApplyFilter = () => {
    fetchData(dateRange.startDate, dateRange.endDate);
  };

  const handleClearFilter = () => {
    setDateRange({ startDate: '', endDate: '' });
    fetchData();
  };

  const commonOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        labels: {
          color: '#f8fafc',
          font: { family: "'Outfit', sans-serif", size: 13, weight: '500' }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        titleColor: '#f8fafc',
        bodyColor: '#94a3b8',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        padding: 12,
        cornerRadius: 8,
        displayColors: true,
        titleFont: { family: "'Outfit', sans-serif", size: 14, weight: '600' },
        bodyFont: { family: "'Outfit', sans-serif", size: 13 }
      }
    },
    scales: {
      x: {
        grid: { display: false, drawBorder: false },
        ticks: { color: '#94a3b8', font: { family: "'Outfit', sans-serif" } }
      },
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)', drawBorder: false },
        ticks: { color: '#94a3b8', font: { family: "'Outfit', sans-serif" } }
      }
    }
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: commonOptions.plugins
  };

  const categoryChartData = categoryStats ? {
    labels: categoryStats.map(cat => cat._id),
    datasets: [
      {
        label: 'Amount by Category',
        data: categoryStats.map(cat => cat.total),
        backgroundColor: [
          '#3b82f6',
          '#8b5cf6',
          '#10b981',
          '#ef4444',
          '#f59e0b',
          '#06b6d4',
          '#ec4899',
        ],
        borderWidth: 0,
        hoverOffset: 6
      },
    ],
  } : null;

  const monthlyChartData = monthlyTrend ? {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Monthly Expenses',
        data: Array(12)
          .fill(0)
          .map((_, i) => {
            const trend = monthlyTrend.find(t => t._id === i + 1);
            return trend ? trend.total : 0;
          }),
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.15)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#1e293b',
        pointBorderColor: '#3b82f6',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 6,
      },
    ],
  } : null;

  if (loading) {
    return (
      <div className="container">
        <div className="page">
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page">
        <h1>Dashboard</h1>
        
        {error && <div className="alert alert-error">{error}</div>}

        <div className="filter-section">
          <h3>Filter by Date Range</h3>
          <div className="filter-group">
            <div className="form-group">
              <label>Start Date</label>
              <input
                type="date"
                name="startDate"
                value={dateRange.startDate}
                onChange={handleFilterChange}
              />
            </div>
            <div className="form-group">
              <label>End Date</label>
              <input
                type="date"
                name="endDate"
                value={dateRange.endDate}
                onChange={handleFilterChange}
              />
            </div>
            <button className="button" onClick={handleApplyFilter}>
              Apply Filter
            </button>
            <button className="button secondary" onClick={handleClearFilter}>
              Clear Filter
            </button>
          </div>
        </div>

        {summary && (
          <div className="grid">
            <div className="stats-card">
              <h3>Total Expenses</h3>
              <div className="value">${summary.totalExpenses?.toFixed(2) || '0.00'}</div>
            </div>
            <div className="stats-card" style={{ backgroundImage: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}>
              <h3>Number of Expenses</h3>
              <div className="value">{summary.expenseCount || 0}</div>
            </div>
            <div className="stats-card" style={{ backgroundImage: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
              <h3>Categories</h3>
              <div className="value">{summary.categoryBreakdown?.length || 0}</div>
            </div>
          </div>
        )}

        <div className="charts-grid">
          {monthlyChartData && (
            <div className="chart-container">
              <h2>Monthly Trend</h2>
              <Line data={monthlyChartData} options={commonOptions} />
            </div>
          )}
          {categoryChartData && (
            <div className="chart-container">
              <h2>Expenses by Category</h2>
              <Pie data={categoryChartData} options={pieOptions} />
            </div>
          )}
        </div>

        {summary?.categoryBreakdown && (
          <div className="card">
            <h2>Category Breakdown</h2>
            <div className="expenses-table-container">
              <table>
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Amount</th>
                    <th>Percentage</th>
                  </tr>
                </thead>
                <tbody>
                  {summary.categoryBreakdown.map((cat, idx) => (
                    <tr key={idx}>
                      <td>
                        <span className="category-badge">{cat.category}</span>
                      </td>
                      <td className="amount">${cat.amount?.toFixed(2) || '0.00'}</td>
                      <td>
                        {((cat.amount / summary.totalExpenses) * 100).toFixed(1)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
