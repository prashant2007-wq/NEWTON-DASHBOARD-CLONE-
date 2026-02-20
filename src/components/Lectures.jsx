import React, { useState } from 'react';
import './Lectures.css';

const Lectures = () => {
  const [lectures] = useState([
    {
      id: 1,
      title: 'Uniform distribution, PMF of uniform distribution, CDF of uniform distribution, ...',
      subject: 'Maths II - B',
      date: 'Feb 16, 2026',
      time: '13:00',
      attended: true,
      xp: 30
    },
    {
      id: 2,
      title: 'Object Oriented Programming, Python OOPs, Python Attributes and Methods, Classes ...',
      subject: 'DSA - B',
      date: 'Feb 16, 2026',
      time: '1:30:00',
      attended: true,
      xp: 30
    },
    {
      id: 3,
      title: 'Modular Arithmetic',
      subject: 'CP Foundation',
      date: 'Feb 14, 2026',
      time: '2:00:00',
      attended: false,
      xp: 0
    },
    {
      id: 4,
      title: 'Discrete Distribution, Uniform distribution, PMF of uniform distribution, CDF of ...',
      subject: 'Maths II Tut 1 - B',
      date: 'Feb 12, 2026',
      time: '1:20:00',
      attended: true,
      xp: 30
    },
    {
      id: 5,
      title: 'Recursion on list',
      subject: 'DSA Lab 1 - B',
      date: 'Feb 12, 2026',
      time: '1:30:00',
      attended: true,
      xp: 30
    },
    {
      id: 6,
      title: 'JavaScript Asynchronous Programming, JavaScript Callback Function, setTimeout, s',
      subject: 'WAP - B',
      date: 'Feb 12, 2026',
      time: '1:30:00',
      attended: true,
      xp: 30
    },
    {
      id: 7,
      title: 'JavaScript Array forEach(), JavaScript Array map(), JavaScript Array filter(), J',
      subject: 'WAP Lab 1 - B',
      date: 'Feb 11, 2026',
      time: '1:30:00',
      attended: true,
      xp: 30
    },
  ]);

  return (
    <div className="lectures-container">
      <div className="lectures-header">
        <div>
          <h1>Lectures</h1>
          <p className="lecture-count">78 lectures</p>
        </div>
        <div className="progress-circle">
          <svg viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="54" className="progress-bg" />
            <circle cx="60" cy="60" r="54" className="progress-fill" style={{ strokeDasharray: `${(74/78) * 339.3} 339.3` }} />
          </svg>
          <div className="progress-text">
            <div className="progress-percentage">95%</div>
            <div className="progress-label">74/78 Attended</div>
          </div>
        </div>
      </div>

      <div className="lectures-controls">
        <div className="search-bar">
          <input type="text" placeholder="Search lecture..." />
        </div>
        <div className="filter-tabs">
          <button className="filter-btn">Subject</button>
          <button className="filter-btn">Session Attended</button>
          <button className="filter-btn">Session Watched</button>
          <button className="filter-btn">Topic</button>
          <button className="filter-btn">Bookmarked</button>
        </div>
      </div>

      <div className="lectures-table">
        <div className="table-header">
          <div className="col-lecture">LECTURE</div>
          <div className="col-attendance">ATTENDANCE</div>
          <div className="col-xp">XP EARNED</div>
        </div>

        {lectures.map((lecture) => (
          <div key={lecture.id} className="table-row">
            <div className="col-lecture">
              <div className="lecture-icon">▶</div>
              <div className="lecture-info">
                <h4>{lecture.title}</h4>
                <p>{lecture.subject} • {lecture.date} • {lecture.time}</p>
              </div>
            </div>
            <div className="col-attendance">
              {lecture.attended ? <span className="badge-success">✓</span> : <span className="badge-pending">-</span>}
            </div>
            <div className="col-xp">
              <span className="xp-badge">2x</span>
              <span className="xp-value">{lecture.xp > 0 ? lecture.xp + '/30' : '0/30'}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Lectures;
