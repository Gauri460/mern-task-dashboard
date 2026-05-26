import React, { useState, useEffect } from 'react';

const API_URL = 'http://localhost:5000/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const fetchTasks = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setTasks(data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchTasks(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title) return;
    try {
      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description })
      });
      setTitle(''); setDescription(''); fetchTasks();
    } catch (err) { console.error(err); }
  };

  const handleStatusChange = async (id, currentStatus) => {
    let nextStatus = currentStatus === 'Pending' ? 'In Progress' : 'Completed';
    try {
      await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus })
      });
      fetchTasks();
    } catch (err) { console.error(err); }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      fetchTasks();
    } catch (err) { console.error(err); }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial', maxWidth: '600px', margin: '0 auto' }}>
      <h2>Task Management Dashboard</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ccc' }}>
        <input type="text" placeholder="Task Title" value={title} onChange={e => setTitle(e.target.value)} style={{ width: '100%', marginBottom: '10px', padding: '8px' }} required />
        <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} style={{ width: '100%', marginBottom: '10px', padding: '8px' }} />
        <button type="submit" style={{ padding: '8px 15px', background: 'blue', color: 'white', border: 'none' }}>Add Task</button>
      </form>

      <div>
        <h3>Tasks List ({tasks.length})</h3>
        {tasks.map(task => (
          <div key={task._id} style={{ padding: '10px', border: '1px solid #eee', marginBottom: '10px', display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <h4>{task.title}</h4>
              <p>{task.description}</p>
              <span style={{ fontSize: '12px', background: '#eee', padding: '2px 6px' }}>{task.status}</span>
            </div>
            <div>
              <button onClick={() => handleStatusChange(task._id, task.status)} style={{ marginRight: '5px' }}>Status →</button>
              <button onClick={() => handleDelete(task._id)} style={{ background: 'red', color: 'white', border: 'none' }}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
