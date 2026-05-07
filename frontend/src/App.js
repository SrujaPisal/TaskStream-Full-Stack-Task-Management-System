import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [search, setSearch] = useState("");

  const API_URL = "http://127.0.0.1:8000/tasks";

  // Fetch tasks whenever search changes
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchTasks();
    }, 300); // 300ms Debounce to optimize API calls

    return () => clearTimeout(delayDebounceFn);
  }, [search]);

  const fetchTasks = async () => {
    const response = await axios.get(`${API_URL}${search ? `?search=${search}` : ""}`);
    setTasks(response.data);
  };

  const addTask = async () => {
    if (newTask.trim()) {
      await axios.post(`${API_URL}?title=${newTask}&priority=${priority}`);
      setNewTask("");
      fetchTasks();
    }
  };

  const toggleTask = async (id) => {
    await axios.patch(`${API_URL}/${id}/toggle`);
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchTasks();
  };

  return (
    <div className="container">
      <h1>Task Manager</h1>

      {/* Feature C: Search Bar */}
      <input 
        className="search-bar"
        type="text" 
        placeholder="Search tasks..." 
        onChange={(e) => setSearch(e.target.value)} 
      />

      <div className="input-box">
        <input 
          type="text" 
          placeholder="New task..." 
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        {/* Feature B: Priority Selection */}
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
        <button className="add-btn" onClick={addTask}>Add</button>
      </div>

      <ul>
        {tasks.map((task) => (
          <li key={task.id} className={`task-item ${task.is_completed ? 'completed' : ''}`}>
            <div onClick={() => toggleTask(task.id)} style={{cursor: 'pointer'}}>
              <span className={`priority-tag ${task.priority.toLowerCase()}`}>{task.priority}</span>
              <span className="task-title">{task.title}</span>
            </div>
            <button className="delete-btn" onClick={() => deleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;