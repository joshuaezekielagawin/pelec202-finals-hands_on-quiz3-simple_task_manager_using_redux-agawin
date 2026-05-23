import { useDispatch } from 'react-redux';
import { deleteTask, toggleTask } from '../taskSlice';

function TaskList({ tasks }) {
  const dispatch = useDispatch();

  if (tasks.length === 0) {
    return <li className="empty-state">No tasks yet. Add your first task above.</li>;
  }

  return (
    <>
      {tasks.map((task) => (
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
      ))}
    </>
  );
}

export default TaskList;
