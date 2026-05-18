import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTask, deleteTask, toggleTask } from './taskSlice';
import './App.css';

function App() {
  const [taskText, setTaskText] = useState('');
  const [error, setError] = useState('');
  const tasks = useSelector((state) => state.tasks.items);
  const dispatch = useDispatch();

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedTask = taskText.trim();

    if (!trimmedTask) {
      setError('Please enter a task before adding.');
      return;
    }

    dispatch(addTask(trimmedTask));
    setTaskText('');
    setError('');
  };

  return (
    <div className="App">
      <div className="task-card">
        <h1>Redux Task Manager</h1>
        <p className="subtitle">Add tasks and watch them update instantly with Redux Toolkit.</p>

        <form className="task-form" onSubmit={handleSubmit}>
          <input
            type="text"
            value={taskText}
            onChange={(event) => setTaskText(event.target.value)}
            placeholder="Enter a new task"
            aria-label="Task input"
          />
          <button type="submit">Add Task</button>
        </form>

        {error && <p className="error-message">{error}</p>}

        <div className="task-summary">
          <span>Total tasks: {tasks.length}</span>
          <span>{tasks.filter((task) => task.completed).length} completed</span>
        </div>

        <ul className="task-list">
          {tasks.length === 0 ? (
            <li className="empty-state">No tasks yet. Add your first task above.</li>
          ) : (
            tasks.map((task) => (
              <li key={task.id} className={task.completed ? 'task-item completed' : 'task-item'}>
                <button
                  type="button"
                  className="check-button"
                  onClick={() => dispatch(toggleTask(task.id))}
                  aria-label={`Mark ${task.text} as ${task.completed ? 'incomplete' : 'completed'}`}
                >
                  {task.completed ? '✓' : '○'}
                </button>
                <span>{task.text}</span>
                <button
                  type="button"
                  className="delete-button"
                  onClick={() => dispatch(deleteTask(task.id))}
                >
                  Delete
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

export default App;
