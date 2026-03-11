import React, { useState, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import './Reports.css';

function Reports({ token }) {
  const [summary, setSummary] = useState(null);
  const [categoryStats, setCategoryStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dateRange, setDateRange] = useState({
    startDate: '',
    endDate: '',
  });

  useEffect(() => {
    fetchReportData();
  }, []);

  const fetchReportData = async (startDate = '', endDate = '') => {
    setLoading(true);
    setError('');

    try {
      const params = new URLSearchParams();
      if (startDate) params.append('startDate', startDate);
      if (endDate) params.append('endDate', endDate);

      const [summaryRes, statsRes] = await Promise.all([
        fetch(`/api/reports/summary?${params}`, {
          headers: { 'Authorization': `Bearer ${token}` },
        }),
        fetch(`/api/reports/category-stats?${params}`, {
          headers: { 'Authorization': `Bearer ${token}` },
        }),
      ]);

      if (!summaryRes.ok || !statsRes.ok) {
        throw new Error('Failed to fetch report data');
      }

      const summaryData = await summaryRes.json();
      const statsData = await statsRes.json();

      setSummary(summaryData);
      setCategoryStats(statsData);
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
    fetchReportData(dateRange.startDate, dateRange.endDate);
  };

  const handleClearFilter = () => {
    setDateRange({ startDate: '', endDate: '' });
    fetchReportData();
  };

  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false, /* Hide legend for bar chart since category labels are on x-axis */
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
        beginAtZero: true,
        grid: { color: 'rgba(255, 255, 255, 0.05)', drawBorder: false },
        ticks: { color: '#94a3b8', font: { family: "'Outfit', sans-serif" } }
      }
    }
  };

  const categoryChartData = categoryStats ? {
    labels: categoryStats.map(cat => cat._id),
    datasets: [
      {
        label: 'Expenses by Category',
        data: categoryStats.map(cat => cat.total),
        backgroundColor: [
          'rgba(59, 130, 246, 0.8)',
          'rgba(139, 92, 246, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(6, 182, 212, 0.8)',
          'rgba(236, 72, 153, 0.8)',
        ],
        borderColor: [
          '#3b82f6',
          '#8b5cf6',
          '#10b981',
          '#ef4444',
          '#f59e0b',
          '#06b6d4',
          '#ec4899',
        ],
        borderWidth: 1,
        borderRadius: 4, /* Modern rounded bar tops */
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
        <h1>Reports</h1>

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
          <>
            <div className="report-summary">
              <div className="summary-card">
                <h3>Total Expenses</h3>
                <div className="summary-value">${summary.totalExpenses?.toFixed(2) || '0.00'}</div>
              </div>
              <div className="summary-card">
                <h3>Total Transactions</h3>
                <div className="summary-value">{summary.expenseCount || 0}</div>
              </div>
              <div className="summary-card">
                <h3>Average Expense</h3>
                <div className="summary-value">
                  ${summary.expenseCount > 0
                    ? (summary.totalExpenses / summary.expenseCount).toFixed(2)
                    : '0.00'}
                </div>
              </div>
            </div>

            {categoryStats && categoryStats.length > 0 && (
              <div className="card">
                <h2>Expenses by Category</h2>
                {categoryChartData && (
                  <div className="chart-wrapper">
                    <Bar
                      data={categoryChartData}
                      options={commonOptions}
                    />
                  </div>
                )}
              </div>
            )}

            {categoryStats && categoryStats.length > 0 && (
              <div className="card">
                <h2>Category Details</h2>
                <div className="expenses-table-container">
                  <table>
                    <thead>
                      <tr>
                        <th>Category</th>
                        <th>Total</th>
                        <th>Count</th>
                        <th>Average</th>
                        <th>Percentage</th>
                      </tr>
                    </thead>
                    <tbody>
                      {categoryStats.map((cat, idx) => (
                        <tr key={idx}>
                          <td><span className="category-badge">{cat._id}</span></td>
                          <td className="amount">${cat.total?.toFixed(2) || '0.00'}</td>
                          <td>{cat.count}</td>
                          <td className="amount">${(cat.total / cat.count).toFixed(2)}</td>
                          <td>{((cat.total / summary.totalExpenses) * 100).toFixed(1)}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default Reports;
