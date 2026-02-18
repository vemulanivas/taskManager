import React from 'react';
import TaskItem from './TaskItem';
import './TaskList.css';

/**
 * TaskList Component - Renders a list of tasks
 * 
 * Key React Concepts:
 * - Rendering Lists: Using array.map() to render multiple elements
 * - Key prop: Critical for React's reconciliation algorithm
 * - Props: Receiving data and callback functions from parent
 * - Component Composition: Breaking down UI into smaller components
 * 
 * JavaScript Concepts:
 * - Array methods: map() to transform objects into JSX
 * - Arrow functions
 * - Callback functions
 */
function TaskList({ tasks, onToggleTask, onDeleteTask, onUpdatePriority }) {
  // If no tasks, show empty message (though parent handles this)
  if (!tasks || tasks.length === 0) {
    return null;
  }

  /**
   * Calculate statistics for the list
   * JavaScript concept: array reduce() method
   */
  const stats = tasks.reduce((acc, task) => ({
    total: acc.total + 1,
    completed: acc.completed + (task.completed ? 1 : 0),
    pending: acc.pending + (!task.completed ? 1 : 0)
  }), { total: 0, completed: 0, pending: 0 });

  return (
    <div className="task-list-container">
      <div className="list-header">
        <h2>Your Tasks</h2>
        <span className="list-count">{stats.pending} pending • {stats.completed} done</span>
      </div>
      
      <ul className="task-list">
        {/* 
          JavaScript concept: array.map() to transform array of objects into JSX elements
          React concept: 'key' prop is crucial for list rendering performance
          
          The key prop helps React identify which items have changed:
          - Without key: React might rerender all items
          - With key: React only rerenders changed items
        */}
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={() => onToggleTask(task.id)}
            onDelete={() => onDeleteTask(task.id)}
            onUpdatePriority={(newPriority) => onUpdatePriority(task.id, newPriority)}
          />
        ))}
      </ul>
    </div>
  );
}

export default TaskList;
