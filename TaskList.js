import React, { useEffect, useState } from 'react';
import axios from 'axios';


const API_URL = 'https://abcd1234.execute-api.ap-south-1.amazonaws.com/dev/tasks';

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');

  const loadTasks = async () => {
    try {
      const res = await axios.get(https://abcd1
        
    234.execute-api.ap-south-1.amazonaws.com/dev/tasks
);
      setTasks(res.data);
    } catch (err) {
      console.error('Failed to load tasks:', err);
    }
  };

  const addTask = async () => {
    try {
      await axios.post(https://abcd1234.execute-api.ap-south-1.amazonaws.com/dev/tasks
, { title });
      setTitle('');
      loadTasks();
    } catch (err) {
      console.error('Failed to add task:', err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`https://abcd1234.execute-api.ap-south-1.amazonaws.com/dev/tasks
/${id}`);
      loadTasks();
    } catch (err) {
      console.error('Failed to delete task:', err);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div>
      <h2>Task List</h2>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task title"
      />
      <button onClick={addTask}>Add</button>
      <ul>
        {tasks.map((t) => (
          <li key={t.id}>
            {t.title}
            <button onClick={() => deleteTask(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
