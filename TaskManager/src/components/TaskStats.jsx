import React from 'react';
import './TaskStats.css';
/**
 * TaskStats Component - Displays task statistics
 * 
 * Key React Concepts:
 * - Functional Components: Simple, stateless component
 * - Props: Receiving data from parent
 * - Conditional Rendering: Show stats based on data
 * - Component Reusability: Can be used in any task app
 * 
 * JavaScript Concepts:
 * - Object Destructuring: Extracting props
 * - Template Literals: Dynamic strings
 * - Percentage calculations
 */
function TaskStats({ total, completed, active, highPriority }) {
  // Calculate percentage completion
  const completionPercentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  // Determine progress color
  const getProgressColor = (percentage) => {
    if (percentage === 0) return '#ef4444'; // red
    if (percentage < 50) return '#f59e0b'; // amber
    if (percentage < 100) return '#3b82f6'; // blue
    return '#10b981'; // green
  };
  const progressColor = getProgressColor(completionPercentage);
  return (
    <div className="task-stats">
      {/* Overall Stats Grid */}
      <div className="stats-grid">
        {/* Total Tasks */}
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <div className="stat-value">{total}</div>
            <div className="stat-label">Total Tasks</div>
          </div>
        </div>

        {/* Completed Tasks */}
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <div className="stat-value">{completed}</div>
            <div className="stat-label">Completed</div>
          </div>
        </div>

        {/* Active Tasks */}
        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <div className="stat-content">
            <div className="stat-value">{active}</div>
            <div className="stat-label">Pending</div>
          </div>
        </div>

        {/* High Priority Tasks */}
        {highPriority > 0 && (
          <div className="stat-card high-priority-card">
            <div className="stat-icon">🔴</div>
            <div className="stat-content">
              <div className="stat-value">{highPriority}</div>
              <div className="stat-label">High Priority</div>
            </div>
          </div>
        )}
      </div>

      {/* Progress Bar */}
      {total > 0 && (
        <div className="progress-section">
          <div className="progress-header">
            <span className="progress-label">Completion Progress</span>
            <span className="progress-percentage" style={{ color: progressColor }}>
              {completionPercentage}%
            </span>
          </div>
          <div className="progress-bar-container">
            <div
              className="progress-bar-fill"
              style={{
                width: `${completionPercentage}%`,
                backgroundColor: progressColor,
                transition: 'width 0.5s ease, background-color 0.5s ease'
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
export default TaskStats;