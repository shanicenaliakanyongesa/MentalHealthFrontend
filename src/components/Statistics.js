import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Bar, Doughnut, Line } from 'react-chartjs-2';

function Statistics({ token }) {
  const [stats, setStats] = useState(null);
  const [demographics, setDemographics] = useState(null);
  const [emotions, setEmotions] = useState(null);
  const [riskFactors, setRiskFactors] = useState(null);
  const [category, setCategory] = useState('demographics');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStatistics();
  }, []);

  const fetchStatistics = async () => {
    setLoading(true);
    try {
      // Fetch all statistics
      const overview = await axios.get('https://mentalhealthbackend-mkk3.onrender.com/api/statistics/overview');
      const demo = await axios.get('https://mentalhealthbackend-mkk3.onrender.com/api/statistics/demographics');
      const emo = await axios.get('https://mentalhealthbackend-mkk3.onrender.com/api/statistics/mental-health/emotions');
      const risk = await axios.get('https://mentalhealthbackend-mkk3.onrender.com/api/statistics/mental-health/risk-factors');
      
      setStats(overview.data);
      setDemographics(demo.data);
      setEmotions(emo.data);
      setRiskFactors(risk.data);
    } catch (err) {
      console.error('Error fetching statistics:', err);
    } finally {
      setLoading(false);
    }
  };

  const renderChart = () => {
    if (category === 'demographics' && demographics) {
      const genderData = {
        labels: demographics.gender.map(g => g.label),
        datasets: [{
          data: demographics.gender.map(g => g.value),
          backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56']
        }]
      };

      return (
        <div className="chart-card">
          <h3>Gender Distribution</h3>
          <div style={{ maxWidth: '300px', margin: '0 auto' }}>
            <Doughnut data={genderData} />
          </div>
        </div>
      );
    }

    if (category === 'mental-health/emotions' && emotions) {
      const stressData = {
        labels: ['Every day', 'Most days', 'Some days', 'Rarely', 'Never'],
        datasets: [{
          label: 'Feel Stressed',
          data: [
            emotions.feel_stressed.every_day,
            emotions.feel_stressed.most_days,
            emotions.feel_stressed.some_days,
            emotions.feel_stressed.rarely,
            emotions.feel_stressed.never
          ],
          backgroundColor: '#FF6384'
        }]
      };

      const happyData = {
        labels: ['Every day', 'Most days', 'Some days', 'Rarely', 'Never'],
        datasets: [{
          label: 'Feel Happy',
          data: [
            emotions.feel_happy.every_day,
            emotions.feel_happy.most_days,
            emotions.feel_happy.some_days,
            emotions.feel_happy.rarely,
            emotions.feel_happy.never
          ],
          backgroundColor: '#36A2EB'
        }]
      };

      return (
        <div className="stats-container">
          <div className="chart-card">
            <h3>Stress Levels</h3>
            <Bar data={stressData} />
          </div>
          <div className="chart-card">
            <h3>Happiness Levels</h3>
            <Bar data={happyData} />
          </div>
        </div>
      );
    }

    if (category === 'mental-health/risk-factors' && riskFactors) {
      const sleepData = {
        labels: ['< 6 hours', '6-8 hours', '> 8 hours'],
        datasets: [{
          data: [
            riskFactors.sleep.less_than_6_hours,
            riskFactors.sleep['6_to_8_hours'],
            riskFactors.sleep.more_than_8_hours
          ],
          backgroundColor: ['#FF6384', '#36A2EB', '#00b894']
        }]
      };

      const activityData = {
        labels: ['Active 60+ min', 'Active 30-60 min', 'Less Active'],
        datasets: [{
          data: [
            riskFactors.physical_activity.active_60plus_minutes,
            riskFactors.physical_activity.active_30_to_60_minutes,
            riskFactors.physical_activity.less_active
          ],
          backgroundColor: ['#00b894', '#fdcb6e', '#e17055']
        }]
      };

      return (
        <div className="stats-container">
          <div className="chart-card">
            <h3>Sleep Patterns</h3>
            <div style={{ maxWidth: '300px', margin: '0 auto' }}>
              <Doughnut data={sleepData} />
            </div>
          </div>
          <div className="chart-card">
            <h3>Physical Activity</h3>
            <div style={{ maxWidth: '300px', margin: '0 auto' }}>
              <Doughnut data={activityData} />
            </div>
          </div>
        </div>
      );
    }

    return <div>Select a category to view statistics</div>;
  };

  if (loading) {
    return <div className="loading">Loading statistics...</div>;
  }

  return (
    <div>
      <h2 style={{ color: 'white', marginBottom: '1.5rem' }}>📊 Statistics Dashboard</h2>
      
      {/* Overview Stats */}
      {stats && (
        <div className="card" style={{ marginBottom: '1.5rem', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
          <h3 style={{ color: 'white' }}>Survey Overview</h3>
          <div style={{ display: 'flex', gap: '2rem', marginTop: '1rem' }}>
            <div>
              <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.total_surveys.toLocaleString()}</div>
              <div>Total Responses</div>
            </div>
            <div>
              <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.date_range}</div>
              <div>Time Period</div>
            </div>
            <div>
              <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.location}</div>
              <div>Location</div>
            </div>
          </div>
        </div>
      )}

      {/* Category Filter */}
      <div className="filter-bar">
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="demographics">Demographics</option>
          <option value="mental-health/emotions">Mental Health - Emotions</option>
          <option value="mental-health/risk-factors">Mental Health - Risk Factors</option>
        </select>
      </div>

      {/* Charts */}
      {renderChart()}

      {/* Additional Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem', marginTop: '1.5rem' }}>
        <div className="card">
          <h3>🧠 Key Insights</h3>
          <ul style={{ paddingLeft: '1.2rem', color: '#666' }}>
            <li>Most students report feeling happy most days</li>
            <li>Stress is a common concern among students</li>
            <li>Physical activity correlates with better mental health</li>
            <li>Social support is crucial for wellbeing</li>
          </ul>
        </div>
        <div className="card">
          <h3>📈 Trends</h3>
          <ul style={{ paddingLeft: '1.2rem', color: '#666' }}>
            <li>Students with 8+ hours sleep show lower stress</li>
            <li>Regular exercise improves mood</li>
            <li>Strong family support reduces anxiety</li>
            <li>School belonging affects overall wellbeing</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Statistics;
