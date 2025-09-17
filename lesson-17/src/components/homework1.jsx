import { useState } from 'react';

function TodoList() {
  const [taskText, setTaskText] = useState('');
  const [taskPriority, setTaskPriority] = useState('low');
  const [tasks, setTasks] = useState([]);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (taskText.trim() === '') return;
    setTasks([...tasks, { text: taskText, priority: taskPriority }]);
    setTaskText('');
    setTaskPriority('low');
  };

  const handleClearList = () => {
    setTasks([]);
  };

  return (
    <div className="form-wrapper">
      <form onSubmit={handleAddTask}>
        <h2>Завдання 1: TODO-лист</h2>
        <label>
          Завдання:
          <textarea value={taskText} onChange={(e) => setTaskText(e.target.value)} />
        </label>
        <label>
          Пріоритет:
          <select value={taskPriority} onChange={(e) => setTaskPriority(e.target.value)}>
            <option value="low">Низький</option>
            <option value="medium">Середній</option>
            <option value="high">Високий</option>
          </select>
        </label>
        <button type="submit">Додати завдання</button>
      </form>

      {tasks.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <h3>Список завдань</h3>
          <ul>
            {tasks.map((task, index) => (
              <li key={index}>
                {task.text} - **{task.priority}**
              </li>
            ))}
          </ul>
          <button type="button" onClick={handleClearList}>Очистити список</button>
        </div>
      )}
    </div>
  );
}

export default TodoList;