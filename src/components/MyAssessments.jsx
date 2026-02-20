import React, { useState } from 'react';
import './MyAssessments.css';

const MyAssessments = () => {
  const [assessments] = useState([
    {
      id: 1,
      subject: 'DSA - B',
      title: 'Recursion on list - Revision',
      date: '11 FEB 2026',
      status: 'solved',
      xp: '16/16',
      topics: 'Recursion on list'
    },
    {
      id: 2,
      subject: 'Maths II - B',
      title: 'Uniform distribution, Bernoulli Distribution, PMF of bernoulli distribution, ...',
      date: '9 FEB 2026',
      status: 'solved',
      xp: '6/6',
      topics: 'Binomial Distribution, Bernoulli Distri'
    },
    {
      id: 3,
      subject: 'DSA - B',
      title: 'Recursion, Linear Recursion - Revision',
      date: '9 FEB 2026',
      status: 'solved',
      xp: '6/10',
      topics: 'Linear Recursion'
    },
    {
      id: 4,
      subject: 'Maths II - B',
      title: 'Mathematical Expectation, Mean, Expected value, Linearity of Expectatio...',
      date: '4 FEB 2026',
      status: 'solved',
      xp: '14/18',
      topics: 'Variance, Expected value'
    },
    {
      id: 5,
      subject: 'WAP - B',
      title: 'JavaScript Functions, JavaScript Types of Functions, JavaScript Higher ...',
      date: '3 FEB 2026',
      status: 'solved',
      xp: '10/10',
      topics: 'JavaScript Callback Function, JavaSc'
    },
    {
      id: 6,
      subject: 'Maths II - B',
      title: 'Mixed Random variable - Revision',
      date: '2 FEB 2026',
      status: 'solved',
      xp: '2/2',
      topics: 'Mixed Random variable'
    },
  ]);

  return (
    <div className="assessments-container">
      <div className="assessments-header">
        <div>
          <h1>My Assessments</h1>
          <p className="assessments-subtitle">Finish your pending assessments to improve your placement score</p>
        </div>
        <div className="progress-circle">
          <svg viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="54" className="progress-bg" />
            <circle cx="60" cy="60" r="54" className="progress-fill" style={{ strokeDasharray: `${(17/17) * 339.3} 339.3` }} />
          </svg>
          <div className="progress-text">
            <div className="progress-percentage">100%</div>
            <div className="progress-label">17/17 Solved</div>
          </div>
        </div>
      </div>

      <div className="assessments-controls">
        <div className="search-bar">
          <input type="text" placeholder="Search assignments or questions" />
        </div>
        <div className="filter-tabs">
          <button className="filter-btn">Subject</button>
          <button className="filter-btn">Status</button>
          <button className="filter-btn">Module</button>
          <button className="filter-btn">More Filters</button>
        </div>
      </div>

      <div className="assessments-table">
        <div className="table-header">
          <div className="col-quiz">QUIZ CONTEST</div>
          <div className="col-status">STATUS</div>
          <div className="col-xp">XP EARNED</div>
          <div className="col-topics">TOPICS</div>
        </div>

        {assessments.map((assessment) => (
          <div key={assessment.id} className="table-row">
            <div className="col-quiz">
              <div className="quiz-info">
                <h4>{assessment.subject}</h4>
                <p>{assessment.title}</p>
                <span className="quiz-date">{assessment.date}</span>
              </div>
            </div>
            <div className="col-status">
              {assessment.status === 'solved' && <span className="badge-success">✓</span>}
            </div>
            <div className="col-xp">
              <span className="xp-badge">2x</span>
              <span className="xp-value">{assessment.xp}</span>
            </div>
            <div className="col-topics">{assessment.topics}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyAssessments;
