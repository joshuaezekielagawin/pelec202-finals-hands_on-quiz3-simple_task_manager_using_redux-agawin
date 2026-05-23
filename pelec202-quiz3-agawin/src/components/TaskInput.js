import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../taskSlice';

function TaskInput() {
  const [taskText, setTaskText] = useState('');
  const [error, setError] = useState('');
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
    <>
      <form className="task-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={taskText}
          onChange={(event) => setTaskText(event.target.value)}
          placeholder="Enter a new task"
          aria-label="Task input"
        />
        <button type="submit" className="primary-button">
          Add Task
        </button>
      </form>
      {error && <p className="error-message">{error}</p>}
    </>
  );
}

export default TaskInput;
