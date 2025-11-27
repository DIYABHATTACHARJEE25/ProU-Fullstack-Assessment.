import { BrowserRouter as Router, Routes, Route, Link, useLocation, useNavigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Tasks from "./pages/Tasks";
import Employees from "./pages/Employees";
import "./styles.css";

function NavBar() {
  const location = useLocation();
  // Hide Navbar on Login page
  if (location.pathname === "/login") return null;

  return (
    <div className="navbar">
      <div className="logo">ProU Task Manager</div>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/employees">Employees</Link>
        <Link to="/tasks">Tasks</Link>
        
        {/* FORCE VISIBLE LOGIN BUTTON */}
        <Link to="/login">
          <button style={{
            backgroundColor: 'white',
            color: '#4c1d95',
            padding: '8px 20px',
            borderRadius: '20px',
            border: 'none',
            fontWeight: 'bold',
            cursor: 'pointer',
            marginLeft: '20px'
          }}>
            LOGIN
          </button>
        </Link>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;