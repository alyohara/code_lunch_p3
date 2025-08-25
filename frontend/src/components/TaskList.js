import React from 'react';

const TaskList = ({ tasks, onToggle, onDelete, onEdit }) => (
  <ul>
    {tasks.map(task => (
      <li key={task.id} className="flex items-center mb-2">
        <input type="checkbox" checked={!!task.completed} onChange={() => onToggle(task.id, task.completed, task.title)} />
        <span className={`flex-1 ml-2 ${task.completed ? 'line-through text-gray-400' : ''}`}>{task.title}</span>
        <button className="ml-2 text-yellow-500" onClick={() => onEdit(task)}>Edit</button>
        <button className="ml-2 text-red-500" onClick={() => onDelete(task.id)}>Delete</button>
      </li>
    ))}
  </ul>
);

export default TaskList;
