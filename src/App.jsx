import './App.css'
import { useState } from 'react'
import Navbar from './components/Navbar'
import LeftSidebar from './components/LeftSidebar'
import MainContent from './components/MainContent'
import RightSidebar from './components/RightSidebar'
import Lectures from './components/Lectures'
import MyAssignments from './components/MyAssignments'
import PastContests from './components/PastContests'
import MyAssessments from './components/MyAssessments'
import Scorecard from './components/Scorecard'
import Timeline from './components/Timeline'
import ExpertSessions from './components/ExpertSessions'
import CalendarPage from './components/CalendarPage'
import Leaderboard from './components/Leaderboard'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  return (
    <div className='app'>
      <Navbar />
      <div className='app-body'>
        <LeftSidebar onNavigate={setCurrentPage} />
        {currentPage === 'home' && (
          <>
            <MainContent />
            <RightSidebar />
          </>
        )}
        {currentPage === 'lectures' && <Lectures />}
        {currentPage === 'assignments' && <MyAssignments />}
        {currentPage === 'contests' && <PastContests />}
        {currentPage === 'assessments' && <MyAssessments />}
        {currentPage === 'scorecard' && <Scorecard />}
        {currentPage === 'timeline' && <Timeline />}
        {currentPage === 'expertSessions' && <ExpertSessions />}
        {currentPage === 'calendar' && <CalendarPage />}
        {currentPage === 'leaderboard' && <Leaderboard />}
      </div>
    </div>
  )
}

export default App
