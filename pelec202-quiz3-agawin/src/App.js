import './App.css';
import { useSelector } from 'react-redux';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';

function App() {
  const tasks = useSelector((state) => state.tasks.items);
  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <div className="App">
      <div className="task-card">
        <h1>Agawin's Redux Task Manager</h1>
        <p className="subtitle">
          Add tasks and watch them update instantly with Redux Toolkit.
        </p>

        <TaskInput />

        <div className="task-summary">
          <span>Total tasks: {tasks.length}</span>
          <span>{completedCount} completed</span>
        </div>

        <ul className="task-list">
          <TaskList tasks={tasks} />
        </ul>
      </div>
      <footer className="app-footer">
        <p>FINALS HANDS-ON QUIZ #3: SIMPLE TASK MANAGER USING REDUX</p>
        <p>© 2026 Joshua Ezekiel Agawin. All rights reserved.</p>
        <p>BSIT-2C</p>
      </footer>
    </div>
  );
}

export default App;
