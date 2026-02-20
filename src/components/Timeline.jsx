import React from 'react'
import './timeline.css'

const Timeline = () => {
  const items = [
    { date: '14 Feb 2026', name: 'Modular Arithmetic', type: 'Lecture', xp: '0/30', completed: false },
    { date: '9 Feb 2026', name: 'Divisibility -2', type: 'Lecture', xp: '30/30', completed: true },
    { date: '5 Feb 2026', name: 'Divisibility', type: 'Lecture', xp: '30/30', completed: true },
    { date: '27 Jan 2026', name: 'Recursion', type: 'Lecture', xp: '0/30', completed: false },
    { date: '24 Jan 2026', name: 'CP Foundation: L1', type: 'Quiz', xp: '36/58', completed: true }
  ]

  return (
    <div className="timeline-page">
      <div className="timeline-inner">
        <h1>My Timeline</h1>
        <div className="filters"> 
          <button className="filter">All</button>
          <button className="filter">Lectures</button>
          <button className="filter">Assignments</button>
          <button className="filter">Contests</button>
          <button className="filter">Quizzes</button>
        </div>

        <div className="timeline-table">
          <div className="timeline-row header">
            <div>Date</div>
            <div>Name</div>
            <div>Completed</div>
            <div>XP Earned</div>
          </div>
          {items.map((it, i) => (
            <div className="timeline-row" key={i}>
              <div className="muted">{it.date}</div>
              <div className="name"><span className={`pill ${it.type.toLowerCase()}`}>{it.type}</span> {it.name}</div>
              <div>{it.completed ? '✓' : '—'}</div>
              <div className="xp">{it.xp}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Timeline
