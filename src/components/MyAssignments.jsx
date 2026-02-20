import React, { useState } from 'react';
import './MyAssignments.css';

const MyAssignments = () => {
  const [assignments] = useState([
    {
      id: 1,
      subject: 'WAP Lab 1 - B',
      title: 'JavaScript Asynchronous Programming, JavaScript Callback Function, setTimeout, s ... In Class',
      release: 'Release - 16 Feb 2026',
      deadline: 'Deadline - 21 Feb 2026 1:01 PM',
      questions: [
        { title: 'Repeat with a Delay - Async Programming', status: 'solved', difficulty: 'easy', xp: '20/20', topics: 'setTimeOut, setInterval, JavaScript Asynchronous Programming', solved: '2330 (80%)' },
        { title: 'Throttling in JavaScript', status: 'partial', difficulty: 'medium', xp: '0/40', topics: 'setTimeOut', solved: '907 (82%)' },
        { title: 'Setting intervals', status: 'solved', difficulty: 'medium', xp: '40/40', topics: 'setInterval', solved: '1534 (93%)' },
        { title: 'Setting timeout in js', status: 'solved', difficulty: 'easy', xp: '20/20', topics: 'setTimeOut, React Native, JavaScript Event Loop', solved: '1784 (97%)' },
      ]
    },
    {
      id: 2,
      subject: 'DSA - B',
      title: 'OOPS - In Class',
      release: 'Release - 16 Feb 2026',
      deadline: 'Deadline - 21 Feb 2026 11:30 AM',
      questions: [
        { title: 'Implement a Bank Account System', status: 'solved', difficulty: 'easy', xp: '20/20', topics: 'Object Oriented Programming', solved: '87 (50%)' },
      ]
    },
  ]);

  return (
    <div className="assignments-container">
      <div className="assignments-header">
        <div>
          <h1>My Assignments</h1>
          <p className="assignments-subtitle">Finish your pending assignments to improve your placement score</p>
        </div>
        <div className="progress-circle">
          <svg viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="54" className="progress-bg" />
            <circle cx="60" cy="60" r="54" className="progress-fill" style={{ strokeDasharray: `${(202/203) * 339.3} 339.3` }} />
          </svg>
          <div className="progress-text">
            <div className="progress-percentage">100%</div>
            <div className="progress-label">202/203 Solved</div>
          </div>
        </div>
      </div>

      <div className="assignments-controls">
        <div className="search-bar">
          <input type="text" placeholder="Search assignment questions" />
        </div>
        <div className="filter-tabs">
          <button className="filter-btn">Subject</button>
          <button className="filter-btn">Status</button>
          <button className="filter-btn">Difficulty</button>
          <button className="filter-btn">Module</button>
          <button className="filter-btn">Past Interview Questions</button>
          <button className="filter-btn">More Filters</button>
        </div>
      </div>

      <div className="assignments-list">
        {assignments.map((assignment) => (
          <div key={assignment.id} className="assignment-section">
            <div className="assignment-header">
              <h3>{assignment.subject}</h3>
              <div className="assignment-meta">
                <p>{assignment.release}</p>
                <p>{assignment.deadline}</p>
              </div>
            </div>
            <div className="assignment-title">{assignment.title}</div>

            <div className="questions-table">
              <div className="table-header">
                <div className="col-status">STATUS</div>
                <div className="col-questions">QUESTIONS</div>
                <div className="col-difficulty">DIFFICULTY</div>
                <div className="col-xp">XP EARNED</div>
                <div className="col-topics">TOPICS</div>
                <div className="col-solved">SOLVED BY</div>
              </div>

              {assignment.questions.map((q, idx) => (
                <div key={idx} className="table-row">
                  <div className="col-status">
                    {q.status === 'solved' && <span className="badge-success">✓</span>}
                    {q.status === 'partial' && <span className="badge-partial">◐</span>}
                  </div>
                  <div className="col-questions">{q.title}</div>
                  <div className="col-difficulty">
                    <span className={`difficulty-badge ${q.difficulty}`}>{q.difficulty}</span>
                  </div>
                  <div className="col-xp">
                    <span className="xp-badge">2x</span>
                    <span className="xp-value">{q.xp}</span>
                  </div>
                  <div className="col-topics">{q.topics}</div>
                  <div className="col-solved">{q.solved}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyAssignments;
