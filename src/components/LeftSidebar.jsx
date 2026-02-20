import React from 'react'
import './leftSidebar.css'

const LeftSidebar = ({ onNavigate }) => {
  return (
    <aside className='left-sidebar'>
      <div className='sidebar-content'>
        <div className='batch-card'>
          <div className='batch-title'>S2'25 CS+AI RU</div>
          <span className='badge'>Enrolled</span>
        </div>

        <nav className='nav-section'>
          <button className='nav-item active' onClick={() => onNavigate('home')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M3 10.5L12 4L21 10.5V20H14V14H10V20H3V10.5Z" fill="#1D4ED8" />
            </svg>
            <span>Home</span>
          </button>
        </nav>

        <div className='section-divider'>
          <div className='section-title'>My Learning</div>
        </div>

        <nav className='nav-section'>
          <button className='nav-item' onClick={() => onNavigate('lectures')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M4 7H20M4 12H14M4 17H20" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span>Lectures</span>
          </button>
          <button className='nav-item' onClick={() => onNavigate('assignments')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M4 17L9 12L13 16L20 9" stroke="#111827" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M4 20H20" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span>My Assignments</span>
          </button>
          <button className='nav-item' onClick={() => onNavigate('contests')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="7" cy="7" r="3" stroke="#111827" strokeWidth="2" />
              <circle cx="17" cy="17" r="3" stroke="#111827" strokeWidth="2" />
              <path d="M9.5 9.5L14.5 14.5" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span>Past Contests</span>
          </button>
          <button className='nav-item' onClick={() => onNavigate('assessments')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M7 7C7 5.34315 8.34315 4 10 4H14C15.6569 4 17 5.34315 17 7V9C17 10.6569 15.6569 12 14 12H10C8.34315 12 7 10.6569 7 9V7Z" stroke="#111827" strokeWidth="2" />
              <path d="M4 20C4 16.6863 6.68629 14 10 14H14C17.3137 14 20 16.6863 20 20" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span>My Assessments</span>
          </button>
        </nav>

        <div className='section-divider'>
          <div className='section-title'>Subjects</div>
        </div>

        <div className='subjects-grid'>
          <div className='subject-item'>CP Foundation</div>
          <div className='subject-item'>DSA - B</div>
          <div className='subject-item'>DSA Lab 1 - B</div>
          <div className='subject-item'>Maths II - B</div>
          <div className='subject-item'>Maths II Tut 1 - B</div>
          <div className='subject-item'>WAP - B</div>
          <div className='subject-item'>WAP Lab 1 - B</div>
        </div>

        <nav className='nav-section'>
          <button className='nav-item' onClick={() => onNavigate('scorecard')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M4 17L9 12L13 16L20 9" stroke="#111827" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M4 20H20" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span>Scorecard</span>
          </button>
          <button className='nav-item' onClick={() => onNavigate('timeline')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="7" cy="7" r="3" stroke="#111827" strokeWidth="2" />
              <circle cx="17" cy="17" r="3" stroke="#111827" strokeWidth="2" />
              <path d="M9.5 9.5L14.5 14.5" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span>My Timeline</span>
          </button>
          <button className='nav-item' onClick={() => onNavigate('expertSessions')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect x="3" y="5" width="18" height="16" rx="2" stroke="#111827" strokeWidth="2" />
              <path d="M8 3V7M16 3V7M3 10H21" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span>Calendar</span>
          </button>
          <button className='nav-item' onClick={() => onNavigate('leaderboard')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M7 4H17V8H7V4Z" stroke="#111827" strokeWidth="2" />
              <path d="M7 8H5C4.44772 8 4 8.44772 4 9V10C4 11.6569 5.34315 13 7 13" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
              <path d="M17 8H19C19.5523 8 20 8.44772 20 9V10C20 11.6569 18.6569 13 17 13" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
              <path d="M9 19H15" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
              <path d="M10 13H14V19H10V13Z" stroke="#111827" strokeWidth="2" />
            </svg>
            <span>Leaderboard</span>
          </button>
          <button className='nav-item' onClick={() => onNavigate('question') }>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect x="5" y="3" width="14" height="18" rx="2" stroke="#111827" strokeWidth="2" />
              <path d="M9 8H15M9 12H13" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span>Question of the Day</span>
          </button>
        </nav>
      </div>

      <div className='sidebar-footer'>
        <button className='concern-button'>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M12 3L19 6V12C19 16.4183 15.866 20.4183 12 21C8.13401 20.4183 5 16.4183 5 12V6L12 3Z" stroke="#0F766E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>Share a Concern</span>
        </button>

        <button className='nav-item help'>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="12" cy="12" r="9" stroke="#111827" strokeWidth="2" />
            <path d="M9.5 9.5C9.5 8.11929 10.6193 7 12 7C13.3807 7 14.5 8.11929 14.5 9.5C14.5 10.3807 14.0386 11.1946 13.2859 11.6662C12.716 12.0234 12 12.5388 12 13.5" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
            <circle cx="12" cy="17" r="1" fill="#111827" />
          </svg>
          <span>Help & Support</span>
        </button>
      </div>
    </aside>
  )
}

export default LeftSidebar
