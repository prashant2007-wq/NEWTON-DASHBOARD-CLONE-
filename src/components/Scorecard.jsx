import React from 'react'
import './scorecard.css'

const Scorecard = () => {
  return (
    <div className="scorecard-page">
      <div className="scorecard-inner">
        <h1>Subject Details</h1>
        <div className="subject-header">
          <div>
            <h3>Maths II - B</h3>
            <p className="muted">4 Credit</p>
            <p className="muted small">Last Updated - 12 Feb 2026, 2:02 pm</p>
          </div>
          <div className="scorecard-compact">Percentage : <strong>30.00 %</strong></div>
        </div>

        <div className="score-table">
          <div className="table-row header">
            <div>COMPONENT</div>
            <div>MARKS OBTAINED</div>
            <div>TOTAL MARKS</div>
            <div>PERCENTAGE (%)</div>
            <div>CURRENT WEIGHTAGE</div>
            <div>FINAL WEIGHTAGE</div>
          </div>

          <div className="table-row">
            <div>Contest 1</div>
            <div className="bold">80</div>
            <div>100</div>
            <div>80.00 %</div>
            <div>5</div>
            <div>-</div>
          </div>

          <div className="table-row muted-row">
            <div>Semester Exam</div>
            <div>-</div>
            <div>100</div>
            <div>-</div>
            <div>40</div>
            <div>-</div>
          </div>

          <div className="attendance-card">
            <div className="attendance-row header">
              <div>COMPONENT</div>
              <div>CLASSES ATTENDED</div>
              <div>TOTAL CLASSES</div>
              <div>ATTENDANCE (%)</div>
              <div>CUTOFF (%)</div>
            </div>
            <div className="attendance-row">
              <div>Attendance</div>
              <div className="bold">13</div>
              <div>13</div>
              <div>100.00 %</div>
              <div>75%</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Scorecard
