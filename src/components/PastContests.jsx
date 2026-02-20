import React, { useState } from 'react';
import './PastContests.css';

const PastContests = () => {
  const [activeTab, setActiveTab] = useState('assignments');

  const assignmentContests = [
    {
      id: 1,
      subject: 'DSA - B',
      title: 'DSA Contest-2 Sec-B',
      release: 'Release - 13 Feb 2026',
      deadline: 'Deadline - 13 Feb 2026 11:30 AM',
      questions: [
        { title: 'Squares Sum', status: 'solved', difficulty: 'easy', xp: '40/40', topics: 'For Loop', solved: '1776 (115%)' },
        { title: 'Sum of Even Squares', status: 'solved', difficulty: 'easy', xp: '40/40', topics: 'Maths, For Loop', solved: '507 (98%)' },
        { title: 'Search an element in a reverse sorted array', status: 'solved', difficulty: 'medium', xp: '80/80', topics: 'Binary Search', solved: '900 (83%)' },
        { title: 'Frequency of a number in a sorted array', status: 'solved', difficulty: 'medium', xp: '40/80', topics: 'Binary Search', solved: '554 (61%)' },
        { title: 'Find the first missing number', status: 'solved', difficulty: 'easy', xp: '20/40', topics: 'Python Function, Brute Force Implementation', solved: '350 (66%)' },
        { title: 'Check Absolute Difference', status: 'solved', difficulty: 'easy', xp: '20/40', topics: 'Python Loops, Brute Force Implementation', solved: '430 (82%)' },
        { title: 'Sorting an Array', status: 'solved', difficulty: 'medium', xp: '80/80', topics: 'Sorting Algorithms', solved: '429 (82%)' },
        { title: 'Find Element in Valley Array', status: 'solved', difficulty: 'hard', xp: '60/120', topics: 'Binary Search', solved: '196 (40%)' },
      ]
    },
  ];

  const quizContests = [
    {
      id: 1,
      subject: 'Maths II - B',
      title: 'Quiz Contest 1',
      release: 'Release - 10 Feb 2026',
      deadline: 'Deadline - 10 Feb 2026 5:00 PM',
      questions: [
        { title: 'Probability Theory Basics', status: 'solved', difficulty: 'medium', xp: '50/50', topics: 'Probability', solved: '234 (75%)' },
        { title: 'Distribution Functions', status: 'solved', difficulty: 'hard', xp: '80/100', topics: 'Statistics', solved: '156 (42%)' },
      ]
    },
  ];

  return (
    <div className="contests-container">
      <div className="contests-header">
        <div>
          <h1>Past Contests</h1>
          <p className="contests-subtitle">Finish backlogs by solving the past assignments</p>
        </div>
      </div>

      <div className="contests-tabs">
        <button
          className={`tab-button ${activeTab === 'assignments' ? 'active' : ''}`}
          onClick={() => setActiveTab('assignments')}
        >
          Assignment Contests <span className="tab-count">7</span>
        </button>
        <button
          className={`tab-button ${activeTab === 'quizzes' ? 'active' : ''}`}
          onClick={() => setActiveTab('quizzes')}
        >
          Quiz Contests <span className="tab-count">6</span>
        </button>
      </div>

      <div className="contests-controls">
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

      <div className="contests-list">
        {activeTab === 'assignments' && assignmentContests.map((contest) => (
          <div key={contest.id} className="contest-section">
            <div className="contest-header">
              <h3>{contest.subject}</h3>
              <div className="contest-meta">
                <p>{contest.release}</p>
                <p>{contest.deadline}</p>
              </div>
            </div>
            <div className="contest-title">{contest.title}</div>

            <div className="questions-table">
              <div className="table-header">
                <div className="col-status">STATUS</div>
                <div className="col-questions">QUESTIONS</div>
                <div className="col-difficulty">DIFFICULTY</div>
                <div className="col-xp">XP EARNED</div>
                <div className="col-topics">TOPICS</div>
                <div className="col-solved">SOLVED BY</div>
              </div>

              {contest.questions.map((q, idx) => (
                <div key={idx} className="table-row">
                  <div className="col-status">
                    {q.status === 'solved' && <span className="badge-success">✓</span>}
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

        {activeTab === 'quizzes' && quizContests.map((contest) => (
          <div key={contest.id} className="contest-section">
            <div className="contest-header">
              <h3>{contest.subject}</h3>
              <div className="contest-meta">
                <p>{contest.release}</p>
                <p>{contest.deadline}</p>
              </div>
            </div>
            <div className="contest-title">{contest.title}</div>

            <div className="questions-table">
              <div className="table-header">
                <div className="col-status">STATUS</div>
                <div className="col-questions">QUESTIONS</div>
                <div className="col-difficulty">DIFFICULTY</div>
                <div className="col-xp">XP EARNED</div>
                <div className="col-topics">TOPICS</div>
                <div className="col-solved">SOLVED BY</div>
              </div>

              {contest.questions.map((q, idx) => (
                <div key={idx} className="table-row">
                  <div className="col-status">
                    {q.status === 'solved' && <span className="badge-success">✓</span>}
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

export default PastContests;
