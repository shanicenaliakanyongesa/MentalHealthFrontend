import React, { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Overview({ token }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, [token]);

  const fetchHistory = async () => {
    try {
      const response = await axios.get('https://mentalhealthbackend-mkk3.onrender.com/api/predictions/history?limit=30', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setHistory(response.data);
    } catch (err) {
      console.log('No history data yet');
    } finally {
      setLoading(false);
    }
  };

  // Prepare chart data
  const chartData = {
    labels: history.slice().reverse().map(item => 
      new Date(item.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    ),
    datasets: [
      {
        label: 'Risk Score',
        data: history.slice().reverse().map(item => item.risk_score),
        borderColor: '#6c5ce7',
        backgroundColor: 'rgba(108, 92, 231, 0.2)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        title: {
          display: true,
          text: 'Risk Score (%)',
        },
      },
    },
    plugins: {
      legend: {
        display: true,
        position: 'top',
      },
    },
  };

  const mentalHealthTips = [
    {
      title: "🧘 Practice Mindfulness",
      fact: "Studies show that just 10 minutes of daily meditation can reduce stress by up to 40%.",
      tip: "Try starting your day with 5 minutes of deep breathing exercises."
    },
    {
      title: "😴 Quality Sleep Matters",
      fact: "Poor sleep is linked to increased anxiety and depression rates.",
      tip: "Aim for 7-9 hours of sleep and maintain a consistent sleep schedule."
    },
    {
      title: "🏃 Exercise is Medicine",
      fact: "Regular physical activity releases endorphins that naturally boost your mood.",
      tip: "Even a 30-minute walk can significantly improve your mental well-being."
    },
    {
      title: "👥 Social Connections",
      fact: "Strong social ties can reduce the risk of mental health issues by up to 50%.",
      tip: "Reach out to a friend or family member today - connection is key!"
    },
    {
      title: "📝 Track Your Feelings",
      fact: "Journaling can help reduce symptoms of depression and anxiety.",
      tip: "Spend 5 minutes each day writing about your thoughts and feelings."
    },
    {
      title: "☀️ Natural Light",
      fact: "Exposure to natural light helps regulate serotonin and melatonin levels.",
      tip: "Try to get at least 30 minutes of sunlight each day."
    }
  ];

  const getRandomTips = () => {
    const shuffled = [...mentalHealthTips].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 3);
  };

  return (
    <div className="overview">
      {/* Header Section */}
      <div className="card" style={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
        color: 'white',
        marginBottom: '1.5rem'
      }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🧠 Project Truth</h1>
        <p style={{ fontSize: '1.2rem', opacity: 0.9 }}>Your AI Mental Wellness Companion - The Full Story</p>
      </div>

      {/* Purpose Section */}
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <h2>📋 What is MindTrack?</h2>
        <p style={{ marginTop: '1rem', lineHeight: '1.8', color: '#444' }}>
          MindTrack is your personal mental wellness companion designed to help you 
          <strong> track, understand, and improve</strong> your mental health over time. 
          We believe that everyone deserves access to tools that support their well-being, 
          and we're here to empower you with personalized insights and encouragement.
        </p>
        <div style={{ marginTop: '1.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
          <div style={{ padding: '1rem', background: '#f8f9fa', borderRadius: '8px' }}>
            <h4 style={{ color: '#6c5ce7' }}>🎯 Personalized Tracking</h4>
            <p style={{ color: '#666', marginTop: '0.5rem' }}>Get insights tailored to your unique mental health journey</p>
          </div>
          <div style={{ padding: '1rem', background: '#f8f9fa', borderRadius: '8px' }}>
            <h4 style={{ color: '#6c5ce7' }}>📊 Progress Analysis</h4>
            <p style={{ color: '#666', marginTop: '0.5rem' }}>Visualize your improvements over time with detailed charts</p>
          </div>
          <div style={{ padding: '1rem', background: '#f8f9fa', borderRadius: '8px' }}>
            <h4 style={{ color: '#6c5ce7' }}>💡 Smart Tips</h4>
            <p style={{ color: '#666', marginTop: '0.5rem' }}>Receive personalized recommendations based on your patterns</p>
          </div>
        </div>
      </div>

      {/* Data Sources Section */}
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <h2>🔬 Where Does Our Data Come From?</h2>
        
        <div style={{ marginTop: '1rem' }}>
          <h3 style={{ color: '#4a90d9', marginTop: '1rem' }}>Machine Learning Model Training</h3>
          <p style={{ lineHeight: '1.7', color: '#444', marginTop: '0.5rem' }}>
            Our AI model was trained on <strong>public mental health datasets</strong> including:
          </p>
          <ul style={{ marginTop: '1rem', paddingLeft: '1.5rem', color: '#444', lineHeight: '1.8' }}>
            <li>PHQ-9 (Patient Health Questionnaire) - A validated depression screening tool</li>
            <li>Kaggle Mental Health Survey datasets</li>
            <li>WHO Mental Health Atlases</li>
            <li>Various academic research datasets on mental well-being</li>
          </ul>
          <p style={{ marginTop: '1rem', padding: '1rem', background: '#e8f4fd', borderRadius: '8px', color: '#2c5282' }}>
            <strong>🔒 Privacy First:</strong> Your personal entries are stored securely and used ONLY to track YOUR progress over time. 
            Your data is never shared with third parties or used to train our model.
          </p>
        </div>

        <div style={{ marginTop: '1.5rem' }}>
          <h3 style={{ color: '#4a90d9' }}>How We Analyze Your Data</h3>
          <p style={{ lineHeight: '1.7', color: '#444', marginTop: '0.5rem' }}>
            When you complete assessments, our ML model analyzes your responses against patterns 
            learned from validated research datasets. This helps us provide:
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
            <div style={{ textAlign: 'center', padding: '1rem' }}>
              <div style={{ fontSize: '2rem' }}>📈</div>
              <div style={{ fontWeight: 'bold', marginTop: '0.5rem' }}>Risk Level Assessment</div>
            </div>
            <div style={{ textAlign: 'center', padding: '1rem' }}>
              <div style={{ fontSize: '2rem' }}>🎯</div>
              <div style={{ fontWeight: 'bold', marginTop: '0.5rem' }}>Personalized Recommendations</div>
            </div>
            <div style={{ textAlign: 'center', padding: '1rem' }}>
              <div style={{ fontSize: '2rem' }}>📊</div>
              <div style={{ fontWeight: 'bold', marginTop: '0.5rem' }}>Trend Analysis</div>
            </div>
          </div>
        </div>
      </div>

      {/* How Tracking Works Section */}
      <div className="card" style={{ marginBottom: '1.5rem' }}>
        <h2>📉 How Does MindTrack Track Your Mental Health?</h2>
        
        <div style={{ marginTop: '1rem' }}>
          <h3 style={{ color: '#00b894' }}>Time-Series Tracking</h3>
          <p style={{ lineHeight: '1.7', color: '#444', marginTop: '0.5rem' }}>
            We track multiple metrics over time to give you a complete picture of your mental well-being:
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
            <div style={{ padding: '1rem', background: '#fff3cd', borderRadius: '8px', textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem' }}>😰</div>
              <div style={{ fontWeight: 'bold', marginTop: '0.5rem' }}>Risk Level</div>
              <div style={{ fontSize: '0.9rem', color: '#666' }}>Low/Medium/High</div>
            </div>
            <div style={{ padding: '1rem', background: '#d4edda', borderRadius: '8px', textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem' }}>😢</div>
              <div style={{ fontWeight: 'bold', marginTop: '0.5rem' }}>Mood</div>
              <div style={{ fontSize: '0.9rem', color: '#666' }}>Daily rating</div>
            </div>
            <div style={{ padding: '1rem', background: '#cce5ff', borderRadius: '8px', textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem' }}>😴</div>
              <div style={{ fontWeight: 'bold', marginTop: '0.5rem' }}>Sleep</div>
              <div style={{ fontSize: '0.9rem', color: '#666' }}>Hours & quality</div>
            </div>
            <div style={{ padding: '1rem', background: '#f8d7da', borderRadius: '8px', textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem' }}>😤</div>
              <div style={{ fontWeight: 'bold', marginTop: '0.5rem' }}>Stress</div>
              <div style={{ fontSize: '0.9rem', color: '#666' }}>Level tracking</div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '1.5rem' }}>
          <h3 style={{ color: '#00b894' }}>Progress Visualization</h3>
          <p style={{ lineHeight: '1.7', color: '#444', marginTop: '0.5rem' }}>
            Your data is visualized in easy-to-understand charts that show:
          </p>
          <ul style={{ marginTop: '0.5rem', paddingLeft: '1.5rem', color: '#444', lineHeight: '1.8' }}>
            <li><strong>Trend Analysis:</strong> See how your risk levels change over weeks and months</li>
            <li><strong>Milestone Celebrations:</strong> We celebrate your improvements and consistency</li>
            <li><strong>Pattern Recognition:</strong> Identify triggers or patterns in your mental health</li>
          </ul>
        </div>

        {/* Progress Chart */}
        <div style={{ marginTop: '1.5rem' }}>
          <h3 style={{ color: '#6c5ce7' }}>Your Progress Over Time</h3>
          {loading ? (
            <p>Loading your progress data...</p>
          ) : history.length > 0 ? (
            <div style={{ height: '300px', marginTop: '1rem' }}>
              <Line data={chartData} options={chartOptions} />
            </div>
          ) : (
            <div style={{ 
              padding: '2rem', 
              textAlign: 'center', 
              background: '#f8f9fa', 
              borderRadius: '8px',
              marginTop: '1rem'
            }}>
              <p style={{ fontSize: '1.1rem', color: '#666' }}>📊 No data yet</p>
              <p style={{ color: '#888', marginTop: '0.5rem' }}>
                Complete your first assessment to start tracking your progress!
              </p>
              <Link 
                to="/questionnaire" 
                className="btn-primary" 
                style={{ 
                  display: 'inline-block', 
                  marginTop: '1rem',
                  textDecoration: 'none',
                  width: 'auto',
                  padding: '0.75rem 2rem'
                }}
              >
                Take First Assessment →
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Did You Know? Tips Section */}
      <div className="card" style={{ marginBottom: '1.5rem', background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white' }}>
        <h2 style={{ color: 'white' }}>💡 Did You Know?</h2>
        <div style={{ marginTop: '1rem', display: 'grid', gap: '1rem' }}>
          {getRandomTips().map((tip, index) => (
            <div key={index} style={{ 
              padding: '1rem', 
              background: 'rgba(255, 255, 255, 0.2)', 
              borderRadius: '8px' 
            }}>
              <h3 style={{ color: 'white', marginBottom: '0.5rem' }}>{tip.title}</h3>
              <p style={{ opacity: 0.9, marginBottom: '0.5rem' }}><strong>Fact:</strong> {tip.fact}</p>
              <p style={{ opacity: 0.9 }}><strong>💡 Tip:</strong> {tip.tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Transparency Section */}
      <div className="card" style={{ marginBottom: '1.5rem', borderLeft: '4px solid #00b894' }}>
        <h2>✅ Our Commitment to Transparency</h2>
        <div style={{ marginTop: '1rem' }}>
          <p style={{ lineHeight: '1.8', color: '#444' }}>
            We believe in being completely transparent about how MindTrack works:
          </p>
          <ul style={{ marginTop: '1rem', paddingLeft: '1.5rem', color: '#444', lineHeight: '2' }}>
            <li><strong>Not a Medical Device:</strong> MindTrack is a wellness tool, not a medical diagnosis tool. Always consult a healthcare professional for medical advice.</li>
            <li><strong>Your Data is Yours:</strong> You can delete your data at any time. We never sell or share your personal information.</li>
            <li><strong>AI Assistance:</strong> Our predictions are based on statistical patterns, not human judgment. They should be used as one factor in understanding your well-being.</li>
            <li><strong>Continuous Improvement:</strong> We regularly update our model to improve accuracy and fairness.</li>
          </ul>
        </div>
        <div style={{ 
          marginTop: '1.5rem', 
          padding: '1.5rem', 
          background: '#e8f5e9', 
          borderRadius: '8px',
          textAlign: 'center'
        }}>
          <p style={{ fontSize: '1.1rem', color: '#2e7d32', fontWeight: 'bold' }}>
            🌟 Remember: You are not alone on this journey. MindTrack is here to support you, every step of the way.
          </p>
        </div>
      </div>

      {/* CTA Section */}
      <div className="card" style={{ textAlign: 'center', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
        <h2 style={{ color: 'white' }}>Ready to Start Your Journey?</h2>
        <p style={{ marginTop: '0.5rem', opacity: 0.9 }}>Take your first assessment and discover the power of tracking your mental health</p>
        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link 
            to="/questionnaire" 
            style={{ 
              background: 'white', 
              color: '#6c5ce7',
              padding: '0.75rem 2rem', 
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: 'bold'
            }}
          >
            📝 Take Assessment
          </Link>
          <Link 
            to="/dashboard" 
            style={{ 
              background: 'rgba(255, 255, 255, 0.2)', 
              color: 'white',
              padding: '0.75rem 2rem', 
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: 'bold'
            }}
          >
            🏠 Go to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Overview;
