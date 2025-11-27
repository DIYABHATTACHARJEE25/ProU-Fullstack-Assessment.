import React from 'react';
import { useNavigate } from 'react-router-dom'; // Hook for navigation
import '../utils/home.css';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="card">
        <h1>ProU Task Manager</h1>
        <p>The next generation fullstack assessment platform. Manage teams and track progress effortlessly.</p>
        
        {/* 👇 This now takes you to LOGIN */}
        <button className="btn" onClick={() => navigate('/login')}>
          Get Started
        </button>
      </div>
    </div>
  );
}

export default Home;