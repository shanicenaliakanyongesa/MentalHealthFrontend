import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Dashboard({ token }) {
  const [latestPrediction, setLatestPrediction] = useState(null);
  const [recentHistory, setRecentHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [token]);

  const fetchData = async () => {
    try {
      // Fetch latest prediction
      const predictionRes = await axios.get('https://mentalhealthbackend-mkk3.onrender.com/api/predictions/latest', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setLatestPrediction(predictionRes.data);

      // Fetch prediction history
      const historyRes = await axios.get('https://mentalhealthbackend-mkk3.onrender.com/api/predictions/history?limit=5', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRecentHistory(historyRes.data);
    } catch (err) {
      console.log('No predictions yet');
    } finally {
      setLoading(false);
    }
  };

  const getRiskClass = (level) => {
    switch (level) {
      case 'Low': return 'risk-low';
      case 'Medium': return 'risk-medium';
      case 'High': return 'risk-high';
      default: return '';
    }
  };

  return (
    <div className="dashboard">
      {/* Welcome Card */}
      <div className="card welcome-card">
        <h2>Welcome to MindTrack! 🧠</h2>
        <p>Your AI Mental Wellness Companion</p>
        <div className="stats-grid">
          <div className="stat-item">
            <div className="number">{recentHistory.length}</div>
            <div>Assessments</div>
          </div>
          <div className="stat-item">
            <div className="number">{latestPrediction ? latestPrediction.risk_score : '--'}</div>
            <div>Latest Score</div>
          </div>
          <div className="stat-item">
            <div className={`number ${latestPrediction ? getRiskClass(latestPrediction.risk_level) : ''}`}>
              {latestPrediction ? latestPrediction.risk_level : 'N/A'}
            </div>
            <div>Risk Level</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3>Quick Actions</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Link to="/questionnaire" className="btn-primary" style={{ textAlign: 'center', textDecoration: 'none' }}>
            📝 Take Assessment
          </Link>
          <Link to="/statistics" className="btn-primary" style={{ textAlign: 'center', textDecoration: 'none', background: '#6c5ce7' }}>
            📊 View Statistics
          </Link>
          <Link to="/progress" className="btn-primary" style={{ textAlign: 'center', textDecoration: 'none', background: '#00b894' }}>
            📈 Track Progress
          </Link>
        </div>
      </div>

      {/* Latest Results */}
      <div className="card">
        <h3>Latest Assessment</h3>
        {loading ? (
          <p>Loading...</p>
        ) : latestPrediction ? (
          <div>
            <div className="risk-score" style={{ 
              fontSize: '3rem', 
              color: latestPrediction.risk_level === 'Low' ? '#00b894' : 
                     latestPrediction.risk_level === 'Medium' ? '#fdcb6e' : '#e17055'
            }}>
              {latestPrediction.risk_level}
            </div>
            <p>Score: {latestPrediction.risk_score}%</p>
            <p style={{ marginTop: '1rem', color: '#666' }}>
              {latestPrediction.risk_level === 'Low' && "Great job! Keep up your healthy habits."}
              {latestPrediction.risk_level === 'Medium' && "You're doing okay, but there's room for improvement."}
              {latestPrediction.risk_level === 'High' && "Consider reaching out for support. We're here to help."}
            </p>
          </div>
        ) : (
          <div>
            <p>No assessments yet.</p>
            <Link to="/questionnaire" style={{ color: '#4a90d9' }}>
              Take your first assessment →
            </Link>
          </div>
        )}
      </div>

      {/* Recent History */}
      <div className="card">
        <h3>Recent History</h3>
        {recentHistory.length > 0 ? (
          <div>
            {recentHistory.map((item) => (
              <div key={item.id} style={{ 
                padding: '0.75rem', 
                borderBottom: '1px solid #eee',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span>{new Date(item.created_at).toLocaleDateString()}</span>
                <span className={getRiskClass(item.risk_level)}>
                  {item.risk_level} ({item.risk_score}%)
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ color: '#666' }}>No history yet. Take your first assessment!</p>
        )}
      </div>

      {/* Tips Card */}
      <div className="card" style={{ gridColumn: '1 / -1' }}>
        <h3>💡 Daily Wellness Tips</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
          <div>
            <h4>🧘 Practice Mindfulness</h4>
            <p style={{ color: '#666' }}>Take 5-10 minutes daily to meditate or practice deep breathing.</p>
          </div>
          <div>
            <h4>🏃 Stay Active</h4>
            <p style={{ color: '#666' }}>Regular physical activity can improve mood and reduce anxiety.</p>
          </div>
          <div>
            <h4>😴 Prioritize Sleep</h4>
            <p style={{ color: '#666' }}>Aim for 7-9 hours of quality sleep each night.</p>
          </div>
          <div>
            <h4>👥 Stay Connected</h4>
            <p style={{ color: '#666' }}>Maintain meaningful connections with friends and family.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
