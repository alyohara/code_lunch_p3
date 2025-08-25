import React, { useState } from 'react';

const TaskForm = ({ onSubmit, initialTitle = '', submitLabel = 'Save' }) => {
  const [title, setTitle] = useState(initialTitle);
  return (
    <form onSubmit={e => { e.preventDefault(); onSubmit(title); setTitle(''); }} className="mb-4 flex">
      <input className="flex-1 p-2 border" value={title} onChange={e => setTitle(e.target.value)} placeholder="Task title" required />
      <button className="ml-2 bg-blue-500 text-white px-4 py-2 rounded" type="submit">{submitLabel}</button>
    </form>
  );
};

export default TaskForm;
