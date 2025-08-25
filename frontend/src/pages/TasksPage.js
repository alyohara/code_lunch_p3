import React, { useEffect, useState } from 'react';
import API from '../services/api';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';

const TasksPage = () => {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(null);

  const fetchTasks = async () => {
    try {
      const res = await API.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      setError('Error loading tasks');
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  const addTask = async (title) => {
    try {
      await API.post('/tasks', { title });
      fetchTasks();
    } catch {
      setError('Error adding task');
    }
  };

  const updateTask = async (id, completed, title) => {
    try {
      await API.put(`/tasks/${id}`, { completed: !completed, title });
      fetchTasks();
    } catch {
      setError('Error updating task');
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      fetchTasks();
    } catch {
      setError('Error deleting task');
    }
  };

  const startEdit = (task) => setEditing(task);
  const saveEdit = async (title) => {
    if (editing) {
      await updateTask(editing.id, editing.completed, title);
      setEditing(null);
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 border rounded">
      <h2 className="text-2xl mb-4">Your Tasks</h2>
      {editing ? (
        <TaskForm onSubmit={saveEdit} initialTitle={editing.title} submitLabel="Update" />
      ) : (
        <TaskForm onSubmit={addTask} submitLabel="Add" />
      )}
      {error && <div className="text-red-500 mb-2">{error}</div>}
      <TaskList tasks={tasks} onToggle={updateTask} onDelete={deleteTask} onEdit={startEdit} />
      <button className="mt-4 text-blue-500" onClick={() => { localStorage.removeItem('token'); window.location.reload(); }}>Logout</button>
    </div>
  );
};

export default TasksPage;
