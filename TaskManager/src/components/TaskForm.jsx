import React, { useState } from 'react';
import './TaskForm.css';

/**
 * TaskForm Component - Handles user input for new tasks
 * 
 * Key React Concepts:
 * - Controlled Components: Input value tied to state
 * - Form Submission: Handling form events
 * - Props: Receiving callback function from parent
 * - Local State: Managing form input state
 * - Event Handlers: onChange and onSubmit events
 * 
 * JavaScript Concepts:
 * - Object Destructuring
 * - String Methods: trim(), length
 * - Event Objects: event.preventDefault()
 */
function TaskForm({ onAddTask }) {
  // Local state for form inputs
  const [inputValue, setInputValue] = useState('');
  const [priority, setPriority] = useState('medium');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  /**
   * Handle input change - Updates state as user types
   * JavaScript concept: event object, target property
   */
  const handleInputChange = (event) => {
    const value = event.target.value;
    setInputValue(value);
    
    // Clear error message when user starts typing again
    if (error) setError('');
    if (success) setSuccess('');
  };

  /**
   * Handle priority change
   */
  const handlePriorityChange = (event) => {
    setPriority(event.target.value);
  };

  /**
   * Handle form submission with validation
   * JavaScript concepts: 
   * - event.preventDefault()
   * - Conditional logic
   * - String validation
   * - setTimeout for timed messages
   */
  const handleSubmit = (event) => {
    event.preventDefault();

    // Validation logic
    if (!inputValue.trim()) {
      setError('Task cannot be empty!');
      return;
    }

    if (inputValue.trim().length < 3) {
      setError('Task must be at least 3 characters long!');
      return;
    }

    if (inputValue.trim().length > 1000) {
      setError('Task must not exceed 1000 characters!');
      return;
    }

    // Call parent function to add task
    try {
      onAddTask(inputValue, priority);
      
      // Show success message
      setSuccess('✅ Task added successfully!');
      
      // Reset form
      setInputValue('');
      setPriority('medium');
      setError('');
      
      // Clear success message after 2 seconds
      setTimeout(() => setSuccess(''), 2000);
    } catch (err) {
      setError('Failed to add task. Please try again.');
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="task-input" className="form-label">
          What do you need to do?
        </label>
        <div className="input-wrapper">
          <input
            id="task-input"
            type="text"
            className={`task-input ${error ? 'input-error' : ''} ${success ? 'input-success' : ''}`}
            placeholder="e.g., Learn React hooks, Build a project..."
            value={inputValue}
            onChange={handleInputChange}
            maxLength={1000}
            aria-label="New task input"
            aria-describedby={error ? 'error-message' : success ? 'success-message' : undefined}
          />
        </div>

        <div className="form-controls">
          <div className="priority-select">
            <label htmlFor="priority" className="priority-label">
              Priority:
            </label>
            <select
              id="priority"
              value={priority}
              onChange={handlePriorityChange}
              className="priority-dropdown"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <button type="submit" className="add-btn" title="Add new task">
            ➕ Add Task
          </button>
        </div>
      </div>
      
      {/* Error message display */}
      {error && (
        <p id="error-message" className="error-message">
          ⚠️ {error}
        </p>
      )}
      
      {/* Success message display */}
      {success && (
        <p id="success-message" className="success-message">
          {success}
        </p>
      )}
      
      {/* Character counter */}
      <p className="char-count" aria-live="polite">
        {inputValue.length} / 1000 characters
      </p>
    </form>
  );
}

export default TaskForm;
