import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [salary, setSalary] = useState('');
  const [investments, setInvestments] = useState('');
  const [allocations, setAllocations] = useState({
    groceries: '',
    expenses: '',
    rent: '',
    savings: ''
  });

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('budgetData');
    if (saved) {
      const data = JSON.parse(saved);
      setSalary(data.salary || '');
      setInvestments(data.investments || '');
      setAllocations(data.allocations || {
        groceries: '',
        expenses: '',
        rent: '',
        savings: ''
      });
    }
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem('budgetData', JSON.stringify({
      salary,
      investments,
      allocations
    }));
  }, [salary, investments, allocations]);

  const handleAllocationChange = (category, value) => {
    setAllocations(prev => ({
      ...prev,
      [category]: value
    }));
  };

  const totalIncome = parseFloat(salary || 0) + parseFloat(investments || 0);
  const totalAllocations = Object.values(allocations).reduce((sum, val) => {
    return sum + parseFloat(val || 0);
  }, 0);
  const remaining = totalIncome - totalAllocations;

  const categories = [
    { key: 'groceries', label: 'Groceries', icon: '🛒' },
    { key: 'expenses', label: 'Expenses', icon: '💳' },
    { key: 'rent', label: 'Rent', icon: '🏠' },
    { key: 'savings', label: 'Savings', icon: '💰' }
  ];

  const resetBudget = () => {
    setSalary('');
    setInvestments('');
    setAllocations({
      groceries: '',
      expenses: '',
      rent: '',
      savings: ''
    });
    localStorage.removeItem('budgetData');
  };

  return (
    <div className="app-container">
      <div className="header">
        <h1>💵 Budget Planner</h1>
        <p>Manage your income and allocations</p>
      </div>

      <div className="content">
        {/* Income Section */}
        <div className="section">
          <h2>📊 Income</h2>
          <div className="input-group">
            <label>
              Salary
              <input
                type="number"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                placeholder="Enter your salary"
                min="0"
                step="0.01"
              />
            </label>
            <label>
              Investments
              <input
                type="number"
                value={investments}
                onChange={(e) => setInvestments(e.target.value)}
                placeholder="Enter investment income"
                min="0"
                step="0.01"
              />
            </label>
          </div>
          <div className="summary">
            <div className="summary-item">
              <span>Total Income:</span>
              <span className="amount">${totalIncome.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Allocations Section */}
        <div className="section">
          <h2>💸 Allocations</h2>
          <div className="allocations-grid">
            {categories.map(category => (
              <div key={category.key} className="allocation-card">
                <div className="card-header">
                  <span className="icon">{category.icon}</span>
                  <h3>{category.label}</h3>
                </div>
                <input
                  type="number"
                  value={allocations[category.key]}
                  onChange={(e) => handleAllocationChange(category.key, e.target.value)}
                  placeholder="$0.00"
                  min="0"
                  step="0.01"
                />
                <div className="percentage">
                  {totalIncome > 0
                    ? `${((parseFloat(allocations[category.key] || 0) / totalIncome) * 100).toFixed(1)}%`
                    : '0%'}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Section */}
        <div className="section summary-section">
          <h2>📈 Summary</h2>
          <div className="summary-grid">
            <div className="summary-item">
              <span>Total Allocations:</span>
              <span className="amount">${totalAllocations.toFixed(2)}</span>
            </div>
            <div className={`summary-item ${remaining >= 0 ? 'positive' : 'negative'}`}>
              <span>Remaining:</span>
              <span className="amount">${remaining.toFixed(2)}</span>
            </div>
          </div>

          {remaining < 0 && (
            <div className="warning">
              ⚠️ You've allocated more than your total income by ${Math.abs(remaining).toFixed(2)}
            </div>
          )}

          {remaining > 0 && (
            <div className="info">
              ℹ️ You have ${remaining.toFixed(2)} left to allocate
            </div>
          )}
        </div>

        {/* Allocation Breakdown */}
        <div className="section">
          <h2>📊 Breakdown</h2>
          <div className="breakdown">
            {categories.map(category => {
              const amount = parseFloat(allocations[category.key] || 0);
              const percentage = totalIncome > 0 ? (amount / totalIncome) * 100 : 0;
              return (
                <div key={category.key} className="breakdown-item">
                  <div className="breakdown-label">
                    <span>{category.label}</span>
                    <span>${amount.toFixed(2)}</span>
                  </div>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${Math.min(percentage, 100)}%` }}
                    />
                  </div>
                  <div className="breakdown-percent">{percentage.toFixed(1)}%</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="section actions">
          <button onClick={resetBudget} className="btn btn-reset">
            🔄 Reset Budget
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
