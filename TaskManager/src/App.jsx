import React, { useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import TaskStats from './components/TaskStats';
import './App.css';

/**
 * App Component - Main component that manages all task state and logic
 * 
 * Key React Concepts Covered:
 * - useState Hook: Managing component state
 * - Props: Passing data and callbacks to child components
 * - Event Handling: Managing user interactions
 * - Conditional Rendering: Shows/hides elements based on state
 * - Component Composition: Breaking down UI into reusable components
 * - Array Methods: map, filter for data manipulation
 * - JSX: JavaScript XML syntax for writing components
 */
function App() {
  // State management - storing tasks as an array of objects
  const [tasks, setTasks] = useState([
    { 
      id: 1, 
      title: 'Learn React fundamentals', 
      completed: false,
      priority: 'high',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
    },
    { 
      id: 2, 
      title: 'Build a project with React', 
      completed: true,
      priority: 'high',
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
    },
    { 
      id: 3, 
      title: 'Learn about hooks', 
      completed: false,
      priority: 'medium',
      createdAt: new Date()

    }
  ]);

  // Filter state - controls which tasks are displayed
  const [filter, setFilter] = useState('all'); // 'all', 'active', 'completed'
  
  // Sort state - controls task ordering
  const [sortBy, setSortBy] = useState('date'); // 'date', 'priority', 'title'

  /**
   * Add a new task to the list
   * JavaScript concepts: Math.max, spread operator, array methods
   */
  const addTask = (title, priority) => {
    if (!title.trim()) return;

    const newTask = {
      id: tasks.length > 0 ? Math.max(...tasks.map(t => t.id), 0) + 1 : 1,
      title: title.trim(),
      completed: false,
      priority: priority || 'medium',
      createdAt: new Date()
    };

    // Update state with new task
    setTasks([...tasks, newTask]);
  };

  /**
   * Toggle task completion status
   * JavaScript concepts: map, ternary operator, object spread
   */
  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id 
        ? { ...task, completed: !task.completed } 
        : task
    ));
  };

  /**
   * Delete a task from the list
   * JavaScript concepts: array filter
   */
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  /**
   * Update a task's priority
   * JavaScript concepts: map, conditional logic
   */
  const updateTaskPriority = (id, newPriority) => {
    setTasks(tasks.map(task =>
      task.id === id 
        ? { ...task, priority: newPriority } 
        : task
    ));
  };

  /**
   * Filter tasks based on completion status
   * JavaScript concepts: switch statement, array filter
   */
  const getFilteredTasks = () => {
    switch (filter) {
      case 'active':
        return tasks.filter(task => !task.completed);
      case 'completed':
        return tasks.filter(task => task.completed);
      default:
        return tasks;
    }
  };

  /**
   * Sort tasks based on selected criteria
   * JavaScript concepts: array sort, date comparison
   */
  const getSortedTasks = (tasksToSort) => {
    const sorted = [...tasksToSort];
    
    switch (sortBy) {
      case 'priority': {
        const priorityOrder = { high: 1, medium: 2, low: 3 };
        return sorted.sort((a, b) => 
          priorityOrder[a.priority] - priorityOrder[b.priority]
        );
      }
      case 'title':
        return sorted.sort((a, b) => 
          a.title.localeCompare(b.title)
        );
      case 'date':
      default:
        return sorted.sort((a, b) => 
          b.createdAt - a.createdAt
        );
    }
  };

  // Apply filtering and sorting
  const filteredTasks = getFilteredTasks();
  const displayedTasks = getSortedTasks(filteredTasks);

  // Calculate statistics
  const totalCount = tasks.length;
  const completedCount = tasks.filter(task => task.completed).length;
  const activeCount = tasks.filter(task => !task.completed).length;
  const highPriorityCount = tasks.filter(task => 
    !task.completed && task.priority === 'high'
  ).length;

  return (
    <div className="app-container">
      {/* Header Section */}
      <header className="app-header">
        <h1>📝 Task Manager</h1>
        <p className="subtitle">Master React with JSX, CSS, and JavaScript</p>
      </header>

      {/* Main Content Section */}
      <main className="app-main">
        {/* Task Input Form Component */}
        <TaskForm onAddTask={addTask} />
        
        {/* Statistics Component */}
        <TaskStats
          total={totalCount}
          completed={completedCount}
          active={activeCount}
          highPriority={highPriorityCount}
        />

        {/* Filter Buttons Section */}
        <div className="filter-section">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All ({totalCount})
          </button>
          <button
            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
            onClick={() => setFilter('active')}
          >
            Active ({activeCount})
          </button>
          <button
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Completed ({completedCount})
          </button>
        </div>

        {/* Sort Controls */}
        <div className="filter-section">
          <label htmlFor="sort-select" style={{ marginRight: '8px', fontWeight: 500 }}>
            Sort by:
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              padding: '8px 12px',
              border: '2px solid var(--border-color)',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 500
            }}
          >
            <option value="date">Date (Newest)</option>
            <option value="priority">Priority</option>
            <option value="title">Title (A-Z)</option>
          </select>
        </div>

        {/* Conditional Rendering - Empty State or Task List */}
        {displayedTasks.length === 0 ? (
          <div className="empty-state">
            <p>
              {filter === 'all' && tasks.length === 0 
                ? '✨ No tasks yet. Add one to get started!' 
                : filter === 'active' 
                ? '🎉 All tasks completed!' 
                : '📭 No completed tasks yet.'}
            </p>
          </div>
        ) : (
          <TaskList
            tasks={displayedTasks}
            onToggleTask={toggleTask}
            onDeleteTask={deleteTask}
            onUpdatePriority={updateTaskPriority}
          />
        )}

        {/* Footer Section */}
        <footer className="app-footer">
          <p>
            Progress: <strong>{completedCount} / {totalCount}</strong> tasks completed
            {highPriorityCount > 0 && (
              <span> • <strong>{highPriorityCount}</strong> high priority tasks pending</span>
            )}
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
 