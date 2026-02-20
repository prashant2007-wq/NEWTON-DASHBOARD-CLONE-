import React from 'react'
import './calendar.css'

const CalendarPage = () => {
  return (
    <div className="calendar-page">
      <div className="calendar-inner">
        <h1>Calendar</h1>
        <div className="calendar-board">
          <div className="calendar-week">
            <div className="day">Sun 15</div>
            <div className="day">Mon 16</div>
            <div className="day">Tue 17</div>
            <div className="day highlighted">Wed 18</div>
            <div className="day">Thu 19</div>
            <div className="day">Fri 20</div>
            <div className="day">Sat 21</div>
          </div>
          <div className="events">
            <div className="event blue">Object Oriented Programming - 09:00 AM</div>
            <div className="event green">JavaScript Asynchronous Program - 01:00 PM</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CalendarPage
