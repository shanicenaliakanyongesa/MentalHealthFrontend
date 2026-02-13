import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Line, Bar } from 'react-chartjs-2';

function Progress({ token }) {
  const [predictions, setPredictions] = useState([]);
  const [trends, setTrends] = useState(null);
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProgressData();
  }, [token]);

  const fetchProgressData = async () => {
    setLoading(true);
    try {
      // Fetch prediction history
      const historyRes = await axios.get('https://mentalhealthbackend-mkk3.onrender.com/api/predictions/history?limit=30', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPredictions(historyRes.data);

      // Fetch trends
      const trendsRes = await axios.get('https://mentalhealthbackend-mkk3.onrender.com/api/predictions/trends?days=30', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTrends(trendsRes.data);

      // Fetch insights
      const insightsRes = await axios.get('https://mentalhealthbackend-mkk3.onrender.com/api/predictions/insights', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setInsights(insightsRes.data);
    } catch (err) {
      console.error('Error fetching progress data:', err);
    } finally {
      setLoading(false);
    }
  };

  const renderChart = () => {
    if (!predictions || predictions.length === 0) {
      return (
        <div className="card">
          <p style={{ color: '#666', textAlign: 'center' }}>
            No progress data yet. Take some assessments to see your progress!
          </p>
        </div>
      );
    }

    const chartData = {
      labels: predictions.slice().reverse().map(p => 
        new Date(p.created_at).toLocaleDateString()
      ),
      datasets: [
        {
          label: 'Risk Score',
          data: predictions.slice().reverse().map(p => p.risk_score),
          borderColor: '#4a90d9',
          backgroundColor: 'rgba(74, 144, 217, 0.2)',
          fill: true,
          tension: 0.4
        }
      ]
    };

    const options = {
      responsive: true,
      plugins: {
        legend: {
          position: 'top',
        },
        title: {
          display: true,
          text: 'Your Risk Score Over Time'
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 100
        }
      }
    };

    return (
      <div className="chart-card">
        <Line data={chartData} options={options} />
      </div>
    );
  };

  const renderAchievements = () => {
    if (!predictions || predictions.length === 0) return null;

    const achievements = [];

    // Check for various achievements
    if (predictions.length >= 1) {
      achievements.push({
        icon: '🌟',
        title: 'First Step',
        description: 'You completed your first assessment!'
      });
    }

    if (predictions.length >= 5) {
      achievements.push({
        icon: '📊',
        title: 'Regular Check-in',
        description: 'You completed 5 assessments!'
      });
    }

    // Check for improvement
    if (trends && trends.trend === 'improving') {
      achievements.push({
        icon: '📈',
        title: 'Getting Better',
        description: 'Your scores have been improving!'
      });
    }

    // Check for consistency (all low risk)
    const allLow = predictions.every(p => p.risk_level === 'Low');
    if (allLow && predictions.length >= 3) {
      achievements.push({
        icon: '🏆',
        title: 'Wellness Champion',
        description: 'You maintained low risk scores!'
      });
    }

    return achievements.map((achievement, index) => (
      <div key={index} className="achievement-card" style={{ marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ fontSize: '2rem' }}>{achievement.icon}</span>
          <div>
            <h4 style={{ margin: 0 }}>{achievement.title}</h4>
            <p style={{ margin: '0.25rem 0 0', opacity: 0.9 }}>{achievement.description}</p>
          </div>
        </div>
      </div>
    ));
  };

  const renderInsights = () => {
    if (!insights || !insights.insights || insights.insights.length === 0) {
      return null;
    }

    return insights.insights.map((insight, index) => (
      <div 
        key={index} 
        className="card"
        style={{ 
          borderLeft: `4px solid ${
            insight.type === 'warning' ? '#e17055' :
            insight.type === 'positive' ? '#00b894' : '#4a90d9'
          }`
        }}
      >
        <h4>{insight.title}</h4>
        <p style={{ color: '#666' }}>{insight.message}</p>
      </div>
    ));
  };

  if (loading) {
    return <div className="loading">Loading progress data...</div>;
  }

  return (
    <div className="progress-container">
      <h2 style={{ color: 'white', marginBottom: '1.5rem' }}>📈 Your Progress</h2>

      {/* Summary Stats */}
      <div className="card" style={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
        color: 'white' 
      }}>
        <h3 style={{ color: 'white' }}>Summary</h3>
        <div style={{ display: 'flex', gap: '2rem', marginTop: '1rem', flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{predictions.length}</div>
            <div>Total Assessments</div>
          </div>
          {trends && (
            <>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{trends.average_score || '--'}</div>
                <div>Average Score</div>
              </div>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', textTransform: 'capitalize' }}>
                  {trends.trend || 'N/A'}
                </div>
                <div>Trend</div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Progress Chart */}
      {renderChart()}

      {/* Achievements */}
      <div style={{ marginTop: '1.5rem' }}>
        <h3 style={{ color: 'white', marginBottom: '1rem' }}>🏅 Your Achievements</h3>
        {renderAchievements()}
      </div>

      {/* Insights */}
      {insights && insights.insights && insights.insights.length > 0 && (
        <div style={{ marginTop: '1.5rem' }}>
          <h3 style={{ color: 'white', marginBottom: '1rem' }}>💡 Personalized Insights</h3>
          {renderInsights()}
        </div>
      )}

      {/* Tips for Improvement */}
      <div className="card" style={{ marginTop: '1.5rem' }}>
        <h3>🌱 Tips for Continued Improvement</h3>
        <ul style={{ paddingLeft: '1.2rem', color: '#666' }}>
          <li>Try to complete at least one assessment per week</li>
          <li>Track your mood daily to identify patterns</li>
          <li>Review your recommendations and try to implement them</li>
          <li>Celebrate your improvements, no matter how small!</li>
          <li>Remember: progress is not always linear - that's okay!</li>
        </ul>
      </div>

      {/* Encouragement Message */}
      {predictions.length > 0 && trends && trends.trend === 'improving' && (
        <div className="card" style={{ 
          background: '#e8f5e9', 
          border: '2px solid #00b894',
          marginTop: '1.5rem'
        }}>
          <h3 style={{ color: '#00b894' }}>🎉 Great Progress!</h3>
          <p style={{ color: '#666' }}>
            Your mental wellness scores have been improving! Keep up the great work. 
            Remember to continue practicing healthy habits and reach out for support when needed.
          </p>
        </div>
      )}
    </div>
  );
}

export default Progress;
