import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../utils/home.css';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      navigate('/employees'); // Redirect to Dashboard after login
    } else {
      alert("Please enter any email to demo.");
    }
  };

  return (
    <div className="home-container">
      <div className="card">
        <h1>Welcome Back</h1>
        <p>Please sign in to continue</p>
        
        <form onSubmit={handleLogin}>
          <input 
            className="form-input"
            type="email" 
            placeholder="admin@prou.com" 
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <input 
            className="form-input"
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          <button className="btn" type="submit">Login</button>
        </form>
        
        {/* Back button */}
        <button 
          onClick={() => navigate('/')}
          style={{marginTop:'15px', background:'transparent', border:'none', color:'white', textDecoration:'underline', cursor:'pointer'}}
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}

export default Login;