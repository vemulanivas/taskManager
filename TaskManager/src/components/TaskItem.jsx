import React, { useState } from 'react';
import './TaskItem.css';

/**
 * TaskItem Component - Displays a single task with interaction buttons
 * 
 * Key React Concepts:
 * - Props destructuring: Getting data from parent
 * - Event Handlers: onClick events for toggle and delete
 * - Conditional Styling: Applying classes based on state
 * - Local UI State: Managing hover/animation state
 * - Inline Styles: Dynamic styling with JavaScript objects
 *
 * JavaScript Concepts:
 * - setTimeout for delayed actions
 * - Template literals for dynamic classes
 * - Object properties and methods
 */
function TaskItem({ task, onToggle, onDelete, onUpdatePriority }) {
  // Local state for delete animation
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  /**
   * Get priority indicator color
   * JavaScript concept: object property access
   */
  const getPriorityColor = (priority) => {
    const colors = {
      high: '#ef4444',
      medium: '#f59e0b',
      low: '#10b981'
    };
    return colors[priority] || colors.medium;
  };

  /**
   * Get priority label with emoji
   * JavaScript concept: object literals and ternary operators
   */
  const getPriorityEmoji = (priority) => {
    const emojis = {
      high: '🔴',
      medium: '🟡',
      low: '🟢'
    };
    return emojis[priority] || '🟡';
  };

  /**
   * Handle delete with animation
   * JavaScript concept: setTimeout for delayed actions
   */
  const handleDelete = () => {
    setIsDeleting(true);
    // Delay actual deletion to allow animation to play
    setTimeout(() => {
      onDelete();
    }, 300);
  };

  /**
   * Format date to readable string
   * JavaScript concept: Date object methods
   */
  const formatDate = (date) => {
    const now = new Date();
    const diffTime = now - date;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  return (
    <li 
      className={`task-item ${task.completed ? 'completed' : ''} ${isDeleting ? 'deleting' : ''}`}
      style={{
        borderLeftColor: getPriorityColor(task.priority)
      }}
    >
      <div className="task-content">
        {/* Checkbox for toggling task completion */}
        <input
          type="checkbox"
          className="task-checkbox"
          checked={task.completed}
          onChange={onToggle}
          aria-label={`Toggle task: ${task.title}`}
        />

        {/* Task title with conditional styling */}
        <div className="task-text">
          <span className="task-title">
            {task.title}
          </span>
          <span className="task-date" title={task.createdAt.toLocaleString()}>
            {formatDate(task.createdAt)}
          </span>
        </div>
      </div>

      <div className="task-actions">
        {/* Priority badge */}
        <div className="priority-badge">
          <span title={`Priority: ${task.priority}`}>
            {getPriorityEmoji(task.priority)}
          </span>
          {isEditing ? (
            <select
              value={task.priority}
              onChange={(e) => {
                onUpdatePriority(e.target.value);
                setIsEditing(false);
              }}
              className="priority-edit"
              autoFocus
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          ) : (
            <button
              className="priority-edit-btn"
              onClick={() => setIsEditing(true)}
              title="Edit priority"
            >
              {task.priority}
            </button>
          )}
        </div>

        {/* Status indicator */}
        <span className="task-status" title={task.completed ? 'Completed' : 'Pending'}>
          {task.completed ? '✅' : '⏳'}
        </span>

        {/* Delete button */}
        <button
          className="delete-btn"
          onClick={handleDelete}
          aria-label={`Delete task: ${task.title}`}
          title="Delete this task"
        >
          🗑️
        </button>
      </div>
    </li>
  );
}

export default TaskItem;
