import { useState, useEffect } from 'react';
import API from '../utils/api';
import '../utils/dashboard.css'; // 👈 Connects the Professional Design

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [selectedEmp, setSelectedEmp] = useState("");
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const tRes = await API.get('/tasks/');
      const eRes = await API.get('/employees/');
      setTasks(tRes.data);
      setEmployees(eRes.data);
    } catch (err) { console.error(err); }
  };

  const addTask = async (e) => {
    e.preventDefault();
    if(!title || !selectedEmp) return alert("Please select a title and employee");
    try {
      await API.post('/tasks/', { title, description: "Web Task", owner_id: selectedEmp });
      fetchData();
      setTitle("");
    } catch (err) { alert("Error adding task"); }
  };

  return (
    <div className="dashboard-container">
      <h1 className="page-title">⚡ Project Tasks</h1>

      <div className="dashboard-grid">
        {/* Left: Add Task */}
        <div className="dashboard-card">
          <h2 className="card-title">Assign New Task</h2>
          <form onSubmit={addTask} className="form-group">
            <input 
              className="input-field" 
              placeholder="Task Title" 
              value={title} 
              onChange={e => setTitle(e.target.value)} 
            />
            <select 
              className="input-field" 
              value={selectedEmp} 
              onChange={e => setSelectedEmp(e.target.value)}
            >
              <option value="">Select Assignee...</option>
              {employees.map(emp => (
                <option key={emp.id} value={emp.id}>{emp.name}</option>
              ))}
            </select>
            <button className="primary-btn" style={{background: 'linear-gradient(135deg, #059669, #10b981)'}}>
              + Assign Task
            </button>
          </form>
        </div>

        {/* Right: Task List */}
        <div className="dashboard-card">
          <h2 className="card-title">Active Tasks</h2>
          <div className="list-container">
            {tasks.length === 0 ? <p style={{color:'#999'}}>No active tasks.</p> : tasks.map(task => (
              <div key={task.id} className="list-item">
                <div>
                  <div className="emp-name">{task.title}</div>
                  <div className="emp-email" style={{fontSize: '12px', color: '#059669'}}>
                     Assigned to: {employees.find(e => e.id === task.owner_id)?.name || "Unknown"}
                  </div>
                </div>
                <span style={{background:'#ecfdf5', color:'#047857', padding:'2px 8px', borderRadius:'10px', fontSize:'10px', fontWeight:'bold'}}>
                  ACTIVE
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Tasks;