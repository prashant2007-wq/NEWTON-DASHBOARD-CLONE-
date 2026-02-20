import React, { useState } from 'react'
import './mainContent.css'

const MainContent = () => {
  const [lectures] = useState([
    {
      id: 1,
      subject: 'Maths II - B',
      title: 'Uniform distribution, PMF of u...',
      duration: '01:30:00',
      points: '30/30',
      date: 'February 16, 2026',
      color: '#0369a1'
    },
    {
      id: 2,
      subject: 'DSA - B',
      title: 'Object Oriented Programming...',
      duration: '01:30:00',
      points: '30/30',
      date: 'February 16, 2026',
      color: '#0369a1'
    },
    {
      id: 3,
      subject: 'CP Foundation',
      title: 'Modular Arithmetic',
      duration: '02:00:00',
      points: '0/30',
      date: 'February 14, 2026',
      color: '#0369a1'
    },
    {
      id: 4,
      subject: 'Maths II Tut 1 - B',
      title: 'Discrete Distribution, Uniform ...',
      duration: '01:20:00',
      points: '30/30',
      date: 'February 12, 2026',
      color: '#0369a1'
    }
  ])

  const [assignments] = useState([
    {
      id: 1,
      subject: 'WAP Lab 1 - B',
      type: 'In Class',
      title: 'JavaScript Asynchronous Programming, JavaScript Callbac...',
      deadline: 'Feb 21st 2026, 1:01 pm',
      points: '60/80',
      solved: '2 / 3 Solved',
      bgColor: '#fce7f3'
    },
    {
      id: 2,
      subject: 'DSA - B',
      type: 'In Class',
      title: 'OOPS - In Class',
      deadline: 'Feb 21st 2026, 11:30 am',
      points: '20/20',
      solved: '1 / 1 Solved',
      bgColor: '#dcfce7'
    },
    {
      id: 3,
      subject: 'DSA Lab 1 - B',
      type: 'In Class',
      title: 'Recursion on list - In Class',
      deadline: 'Feb 17th 2026, 11:23 am',
      points: '60/60',
      solved: '2 / 2 Solved',
      bgColor: '#dcfce7'
    },
    {
      id: 4,
      subject: 'WAP - B',
      type: 'In Class',
      title: 'Java OOP and Encapsulation',
      deadline: 'Feb 18th 2026, 2:00 pm',
      points: '40/40',
      solved: '1 / 1 Solved',
      bgColor: '#dcfce7'
    }
  ])

  return (
    <div className='main-content'>
      {/* Latest Released Section */}
      <div className='content-section'>
        <div className='section-header'>
          <div className='header-title'>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="9" stroke="#111827" strokeWidth="2"/>
              <path d="M12 6V12L16 14" stroke="#111827" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <h2>Latest Released</h2>
          </div>
          <p className='section-subtitle'>All your tasks released recently</p>
        </div>

        <div className='assignments-container'>
          <button className='nav-arrow prev'>←</button>
          <div className='assignments-scroll'>
            {assignments.map((assignment) => (
              <div key={assignment.id} className='assignment-card' style={{backgroundColor: assignment.bgColor}}>
                <div className='card-badge'>{assignment.type}</div>
                <h3 className='card-title'>{assignment.title}</h3>
                <p className='card-deadline'>Deadline is {assignment.deadline}</p>
                
                <div className='card-stats'>
                  <span className='stat-label'>2x</span>
                  <span className='stat-value'>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#f59e0b" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="12" cy="12" r="10" fill="#f59e0b"/>
                    </svg>
                    {assignment.points}
                  </span>
                </div>

                <div className='card-footer'>
                  <span className='solved-count'>{assignment.solved}</span>
                  <button className='solve-btn'>Solve</button>
                </div>
              </div>
            ))}
          </div>
          <button className='nav-arrow next'>→</button>
        </div>
      </div>

      {/* Upcoming Deadlines Section */}
      <div className='content-section'>
        <div className='section-header'>
          <div className='header-title'>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="9" stroke="#111827" strokeWidth="2"/>
              <path d="M12 6V12L16 14" stroke="#111827" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <h2>Upcoming Deadlines</h2>
          </div>
          <p className='section-subtitle'>Tasks that are due</p>
        </div>

        <div className='deadlines-list'>
          {assignments.slice(0, 1).map((deadline) => (
            <div key={deadline.id} className='deadline-card' style={{backgroundColor: deadline.bgColor}}>
              <div className='deadline-left'>
                <div className='card-badge'>{deadline.type}</div>
                <div className='deadline-badge-red'>due on 21 Feb</div>
                <h3 className='card-title'>{deadline.title}</h3>
                <p className='deadline-info'>Deadline is {deadline.deadline}</p>
                <div className='card-stats'>
                  <span className='stat-label'>2x</span>
                  <span className='stat-value'>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#f59e0b" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="12" cy="12" r="10" fill="#f59e0b"/>
                    </svg>
                    {deadline.points}
                  </span>
                </div>
              </div>
              <div className='deadline-right'>
                <div className='solved-count'>{deadline.solved}</div>
                <button className='solve-btn'>Solve</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Your Performance Section */}
      <div className='content-section'>
        <h2 className='section-main-title'>Your performance</h2>
        
        <div className='performance-grid'>
          <div className='performance-card'>
            <div className='perf-icon lecture'>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="2"/>
                <path d="M3 9H21" stroke="currentColor" strokeWidth="2"/>
              </svg>
            </div>
            <div className='perf-content'>
              <p className='perf-label'>Lecture</p>
              <p className='perf-value'>94%</p>
              <p className='perf-detail'>(74/78)</p>
            </div>
            <svg className='perf-arrow' width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 6L15 12L9 18" stroke="#d1d5db" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          <div className='performance-card'>
            <div className='perf-icon assignment'>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="4" y="2" width="16" height="20" rx="2" stroke="currentColor" strokeWidth="2"/>
                <path d="M8 7H16M8 12H16M8 17H13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <div className='perf-content'>
              <p className='perf-label'>My Assignments</p>
              <p className='perf-value'>99%</p>
              <p className='perf-detail'>(201/202)</p>
            </div>
            <svg className='perf-arrow' width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 6L15 12L9 18" stroke="#d1d5db" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          <div className='performance-card'>
            <div className='perf-icon contest'>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L15.09 8.26H21.77L16.54 12.25L18.63 18.5L12 14.51L5.37 18.5L7.46 12.25L2.23 8.26H8.91L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className='perf-content'>
              <p className='perf-label'>Contests</p>
              <p className='perf-value'>100%</p>
              <p className='perf-detail'>(36/36)</p>
            </div>
            <svg className='perf-arrow' width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 6L15 12L9 18" stroke="#d1d5db" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          <div className='performance-card'>
            <div className='perf-icon quiz'>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="2"/>
                <circle cx="9" cy="9" r="1" fill="currentColor"/>
                <circle cx="15" cy="9" r="1" fill="currentColor"/>
                <path d="M9 14C10.5 15.5 13.5 15.5 15 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <div className='perf-content'>
              <p className='perf-label'>Quizzes</p>
              <p className='perf-value'>100%</p>
              <p className='perf-detail'>(17/17)</p>
            </div>
            <svg className='perf-arrow' width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 6L15 12L9 18" stroke="#d1d5db" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Your Lectures Section */}
      <div className='content-section'>
        <div className='section-header-with-view'>
          <h2 className='section-main-title'>Your lectures</h2>
          <a href="#" className='view-all-link'>VIEW ALL</a>
        </div>
        <p className='section-subtitle'>Watch the lectures till you get a good grip on all the topics</p>

        <div className='lectures-scroll'>
          {lectures.map((lecture) => (
            <div key={lecture.id} className='lecture-card' style={{borderTopColor: lecture.color}}>
              <div className='lecture-thumbnail'>
                <button className='play-btn'>▶</button>
                <div className='lecture-duration'>{lecture.duration}</div>
                <span className='lecture-badge'>{lecture.subject}</span>
              </div>
              <h3 className='lecture-title'>{lecture.title}</h3>
              <div className='lecture-footer'>
                <span className='points-icon'>2x</span>
                <span className='points-value'>{lecture.points}</span>
              </div>
              <p className='lecture-date'>{lecture.date}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Your Sessions Section */}
      <div className='content-section'>
        <h2 className='section-main-title'>Your Sessions</h2>
        <div className='sessions-card'>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M17 21H7C5.89543 21 5 20.1046 5 19V5C5 3.89543 5.89543 3 7 3H17C18.1046 3 19 3.89543 19 5V19C19 20.1046 18.1046 21 17 21Z" stroke="#d1d5db" strokeWidth="2"/>
            <circle cx="12" cy="10" r="2" stroke="#d1d5db" strokeWidth="2"/>
            <path d="M8 16C9 15 11 14.5 12 14.5C13 14.5 15 15 16 16" stroke="#d1d5db" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <div className='session-content'>
            <p className='session-title'>Group Sessions</p>
            <p className='session-count'>0</p>
          </div>
          <svg className='session-arrow' width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 6L15 12L9 18" stroke="#d1d5db" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>

      {/* Notes Section */}
      <div className='content-section'>
        <div className='notes-card'>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 5C4 3.89543 4.89543 3 6 3H14L20 9V19C20 20.1046 19.1046 21 18 21H6C4.89543 21 4 20.1046 4 19V5Z" stroke="#d1d5db" strokeWidth="2"/>
            <path d="M14 3V9H20" stroke="#d1d5db" strokeWidth="2"/>
            <path d="M8 13H16M8 17H14" stroke="#d1d5db" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <div className='notes-content'>
            <p className='notes-title'>Notes</p>
            <p className='notes-description'>Reading the notes will help you to learn the topics covered in the class</p>
          </div>
          <button className='read-more-btn'>Read More</button>
        </div>
      </div>
    </div>
  )
}

export default MainContent
