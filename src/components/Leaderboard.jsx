import React from 'react'
import './leaderboard.css'

const Leaderboard = () => {
  const rows = [
    { rank:1, name:'PRASHANT S BISHT', xp:7828, time:'15 min ago' },
    { rank:2, name:'Kritarth Patel', xp:6994, time:'1 hr 15 min ago' },
    { rank:3, name:'Jyoti Kesari', xp:6778, time:'11 min ago' }
  ]

  return (
    <div className="leaderboard-page">
      <div className="leaderboard-inner">
        <h1>Leaderboard</h1>
        <div className="hero">
          <div className="hero-content">February 2026 Contest</div>
        </div>

        <div className="leaderboard-table">
          {rows.map(r => (
            <div className="leader-row" key={r.rank}>
              <div className="rank">{r.rank}</div>
              <div className="name">{r.name}</div>
              <div className="xp">{r.xp}</div>
              <div className="time muted">{r.time}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Leaderboard
