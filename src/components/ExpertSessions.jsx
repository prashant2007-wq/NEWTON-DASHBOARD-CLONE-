import React from 'react'
import './expertSessions.css'

const ExpertSessions = () => {
  return (
    <div className="expert-page">
      <div className="expert-inner">
        <div className="hero">
          <div className="hero-left">
            <h2>Expert Sessions</h2>
            <p>Enhance your learning with personalised mentorship</p>
            <button className="request-btn">Request Mentor Session</button>
          </div>
        </div>

        <div className="tabs">
          <button className="tab active">Upcoming 0</button>
          <button className="tab">Past Sessions 0</button>
        </div>

        <div className="empty">No upcoming sessions.</div>
      </div>
    </div>
  )
}

export default ExpertSessions
