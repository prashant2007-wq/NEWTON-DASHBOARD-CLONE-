// RightSidebar.jsx
import React from 'react';
import './rightSidebar.css';

const RightSidebar = () => {
  return (
    <div className="right-sidebar">
      {/* Question Card */}
      <div className="question-card">
        <div className="card-header">
          <span className="live-badge">LIVE</span>
          <span className="timer">ENDS IN 16:02:49</span>
        </div>
        
        <h3 className="card-title">QUESTION OF THE DAY</h3>
        <h2 className="question-title">Contest Completion Ranki...</h2>
        
        <div className="participants">
          <div className="avatar-group">
            <img src="https://i.pravatar.cc/40?img=1" alt="user1" className="avatar" />
            <img src="https://i.pravatar.cc/40?img=2" alt="user2" className="avatar" />
            <img src="https://i.pravatar.cc/40?img=3" alt="user3" className="avatar" />
            <img src="https://i.pravatar.cc/40?img=4" alt="user4" className="avatar" />
            <img src="https://i.pravatar.cc/40?img=5" alt="user5" className="avatar" />
          </div>
          <span style={{fontWeight: '600', color: '#333', whiteSpace: 'nowrap'}}>163 people</span>
        </div>
        
        <button className="btn-primary">
          View Leaderboard →
        </button>
        
        <button className="btn-secondary">
          View Submission
        </button>
      </div>

      {/* Calendar Section */}
      <div className="calendar-section">
        <div className="section-header">
          <h3>Calendar</h3>
          <button className="view-btn">View 📅</button>
        </div>
        <p className="section-subtitle">Your schedule for the next days</p>
        
        <div className="events-banner">
          You have 3 events today
        </div>
        
        <div className="events-list">
          <div className="event-item">
            <div className="event-date">
              <div className="date-number">16</div>
              <div className="date-day">MON</div>
            </div>
            <div className="event-details">
              <h4>DSA - B</h4>
              <p>Lecture</p>
              <span className="event-time">9:00 AM - 10:30 AM</span>
            </div>
          </div>
          
          <div className="event-item">
            <div className="event-date">
              <div className="date-number">16</div>
              <div className="date-day">MON</div>
            </div>
            <div className="event-details">
              <h4>Maths II - B</h4>
              <p>Lecture</p>
              <span className="event-time">10:30 AM - 12:00 PM</span>
            </div>
          </div>
          
          <div className="event-item">
            <div className="event-date">
              <div className="date-number">16</div>
              <div className="date-day">MON</div>
            </div>
            <div className="event-details">
              <h4>WAP Lab 1 - B</h4>
              <p>Lecture</p>
              <span className="event-time">1:00 PM - 2:30 PM</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightSidebar;