import { useState, useEffect } from 'react';
import API from '../utils/api';
import '../utils/dashboard.css'; // <--- Importing the new design

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    API.get('/employees/')
       .then(res => setEmployees(res.data))
       .catch(console.error);
  }, []);

  const addEmployee = async (e) => {
    e.preventDefault();
    try {
      await API.post('/employees/', { name, email, department: "IT" });
      const res = await API.get('/employees/');
      setEmployees(res.data);
      setName(""); setEmail("");
    } catch (err) { alert("Error adding employee"); }
  };

  return (
    <div className="dashboard-container">
      <h1 className="page-title">👥 Team Management</h1>
      
      <div className="dashboard-grid">
        {/* Left Column: Form */}
        <div className="dashboard-card">
          <h2 className="card-title">Add New Employee</h2>
          <form onSubmit={addEmployee} className="form-group">
            <input 
              className="input-field" 
              placeholder="Full Name" 
              value={name} 
              onChange={e => setName(e.target.value)} 
              required
            />
            <input 
              className="input-field" 
              placeholder="Email Address" 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              required
            />
            <button className="primary-btn">
              + Add Employee
            </button>
          </form>
        </div>

        {/* Right Column: List */}
        <div className="dashboard-card">
          <h2 className="card-title">Current Team</h2>
          <div className="list-container">
            {employees.length === 0 ? (
              <p style={{color: '#999', fontStyle: 'italic'}}>No employees found yet.</p>
            ) : (
              employees.map(emp => (
                <div key={emp.id} className="list-item">
                  <span className="emp-name">{emp.name}</span>
                  <span className="emp-email">{emp.email}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Employees;