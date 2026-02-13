import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, BarElement } from 'chart.js';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import Questionnaire from './components/Questionnaire';
import Statistics from './components/Statistics';
import Progress from './components/Progress';
import Overview from './components/Overview';

// Register Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, BarElement);

function App() {
  const [token, setToken] = useState(localStorage.getItem('mindtrack_token'));
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (token) {
      // Fetch user info
      fetch('https://mentalhealthbackend-mkk3.onrender.com/api/auth/me', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      .then(res => res.json())
      .then(data => {
        if (data.username) {
          setUser(data);
        }
      })
      .catch(() => {
        logout();
      });
    }
  }, [token]);

  const login = (newToken) => {
    localStorage.setItem('mindtrack_token', newToken);
    setToken(newToken);
  };

  const logout = () => {
    localStorage.removeItem('mindtrack_token');
    setToken(null);
    setUser(null);
  };

  return (
    <Router>
      <div className="app">
        {token && (
          <nav className="navbar">
            <div className="nav-brand">
              <h1>🧠 MindTrack</h1>
            </div>
            <div className="nav-links">
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/questionnaire">Questionnaire</Link>
              <Link to="/statistics">Statistics</Link>
              <Link to="/progress">Progress</Link>
              <Link to="/overview">Project Truth</Link>
              <button onClick={logout} className="logout-btn">Logout</button>
            </div>
          </nav>
        )}

        <div className="main-content">
          <Routes>
            <Route path="/login" element={!token ? <Login onLogin={login} /> : <Navigate to="/dashboard" />} />
            <Route path="/register" element={!token ? <Register /> : <Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={token ? <Dashboard token={token} /> : <Navigate to="/login" />} />
            <Route path="/questionnaire" element={token ? <Questionnaire token={token} /> : <Navigate to="/login" />} />
            <Route path="/statistics" element={token ? <Statistics token={token} /> : <Navigate to="/login" />} />
            <Route path="/progress" element={token ? <Progress token={token} /> : <Navigate to="/login" />} />
            <Route path="/overview" element={token ? <Overview token={token} /> : <Navigate to="/login" />} />
            <Route path="/" element={<Navigate to={token ? "/dashboard" : "/login"} />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
