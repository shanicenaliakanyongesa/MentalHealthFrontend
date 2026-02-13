import React, { useState } from 'react';
import axios from 'axios';

function Questionnaire({ token }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    feel_sad: 3,
    feel_lonely: 3,
    feel_confident: 3,
    feel_stressed: 3,
    feel_happy: 3,
    feel_angry: 3,
    hours_sleep: 7,
    minutes_physical_activity: 60,
    friends_count: 3,
    family_support: 3,
    school_belonging: 3,
    self_harm_ever: false,
    self_harm_frequency: 'Never',
    bullied_recently: false,
    stress_level: 5,
    anxiety_level: 5
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const questions = [
    { key: 'feel_sad', label: 'How often do you feel sad?', scale: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'] },
    { key: 'feel_lonely', label: 'How often do you feel lonely?', scale: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'] },
    { key: 'feel_confident', label: 'How often do you feel confident?', scale: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'] },
    { key: 'feel_stressed', label: 'How often do you feel stressed?', scale: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'] },
    { key: 'feel_happy', label: 'How often do you feel happy?', scale: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'] },
    { key: 'feel_angry', label: 'How often do you feel angry?', scale: ['Never', 'Rarely', 'Sometimes', 'Often', 'Always'] },
    { key: 'hours_sleep', label: 'How many hours of sleep do you get on average?', type: 'range', min: 0, max: 12 },
    { key: 'minutes_physical_activity', label: 'How many minutes of physical activity do you do per week?', type: 'range', min: 0, max: 300 },
    { key: 'friends_count', label: 'How many close friends do you have?', type: 'range', min: 0, max: 5 },
    { key: 'family_support', label: 'How much support do you get from your family?', scale: ['None', 'A little', 'Some', 'A lot', 'Very much'] },
    { key: 'school_belonging', label: 'How much do you feel you belong at school?', scale: ['Not at all', 'A little', 'Somewhat', 'Mostly', 'Completely'] },
    { key: 'self_harm_ever', label: 'Have you ever hurt yourself on purpose?', type: 'boolean' },
    { key: 'self_harm_frequency', label: 'How often do you hurt yourself?', type: 'select', options: ['Never', 'Rarely', 'Sometimes', 'Often'] },
    { key: 'bullied_recently', label: 'Have you been bullied recently?', type: 'boolean' },
    { key: 'stress_level', label: 'What is your stress level (1 = low, 10 = high)?', type: 'range', min: 1, max: 10 },
    { key: 'anxiety_level', label: 'What is your anxiety level (1 = low, 10 = high)?', type: 'range', min: 1, max: 10 }
  ];

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const response = await axios.post(
        'https://mentalhealthbackend-mkk3.onrender.com/api/questionnaire/submit',
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setResult(response.data);
    } catch (err) {
      console.error('Error submitting questionnaire:', err);
      alert('Failed to submit. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderQuestion = () => {
    const q = questions[currentStep];
    const value = formData[q.key];

    if (result) {
      return (
        <div className="results-card">
          <h2>Your Results 🎉</h2>
          <div className="risk-score" style={{ 
            color: result.risk_level === 'Low' ? '#00b894' : 
                   result.risk_level === 'Medium' ? '#fdcb6e' : '#e17055'
          }}>
            {result.risk_level}
          </div>
          <p>Risk Score: {result.risk_score}%</p>
          
          {result.factors && result.factors.length > 0 && (
            <div style={{ textAlign: 'left', marginTop: '1.5rem' }}>
              <h4>Identified Factors:</h4>
              {result.factors.map((factor, i) => (
                <div key={i} className="recommendation-item" style={{ borderLeftColor: '#e17055' }}>
                  ⚠️ {factor}
                </div>
              ))}
            </div>
          )}
          
          <div className="recommendations">
            <h4>Recommendations:</h4>
            {result.recommendations && result.recommendations.map((rec, i) => (
              <div key={i} className="recommendation-item">
                💡 {rec}
              </div>
            ))}
          </div>
          
          <button 
            className="btn-primary" 
            style={{ marginTop: '1.5rem' }}
            onClick={() => {
              setResult(null);
              setCurrentStep(0);
            }}
          >
            Take Another Assessment
          </button>
        </div>
      );
    }

    return (
      <div className="question-card">
        <h3>Question {currentStep + 1} of {questions.length}</h3>
        <p style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>{q.label}</p>
        
        {q.scale && (
          <div className="scale-options">
            {q.scale.map((option, i) => (
              <button
                key={i}
                className={`scale-btn ${value === i + 1 ? 'selected' : ''}`}
                onClick={() => setFormData({ ...formData, [q.key]: i + 1 })}
              >
                {option}
              </button>
            ))}
          </div>
        )}
        
        {q.type === 'range' && (
          <div>
            <input
              type="range"
              className="range-slider"
              min={q.min}
              max={q.max}
              value={value}
              onChange={(e) => setFormData({ ...formData, [q.key]: parseInt(e.target.value) })}
            />
            <p style={{ textAlign: 'center', fontSize: '1.5rem', fontWeight: 'bold' }}>{value}</p>
          </div>
        )}
        
        {q.type === 'boolean' && (
          <div className="scale-options">
            <button
              className={`scale-btn ${value === true ? 'selected' : ''}`}
              onClick={() => setFormData({ ...formData, [q.key]: true })}
            >
              Yes
            </button>
            <button
              className={`scale-btn ${value === false ? 'selected' : ''}`}
              onClick={() => setFormData({ ...formData, [q.key]: false })}
            >
              No
            </button>
          </div>
        )}
        
        {q.type === 'select' && (
          <div className="scale-options">
            {q.options.map((option, i) => (
              <button
                key={i}
                className={`scale-btn ${value === option ? 'selected' : ''}`}
                onClick={() => setFormData({ ...formData, [q.key]: option })}
              >
                {option}
              </button>
            ))}
          </div>
        )}
        
        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <button 
            className="btn-primary" 
            onClick={handlePrev}
            disabled={currentStep === 0}
            style={{ opacity: currentStep === 0 ? 0.5 : 1 }}
          >
            Previous
          </button>
          <button 
            className="btn-primary" 
            onClick={handleNext}
            disabled={loading}
          >
            {currentStep === questions.length - 1 ? (loading ? 'Submitting...' : 'Submit') : 'Next'}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="questionnaire-container">
      {renderQuestion()}
    </div>
  );
}

export default Questionnaire;
