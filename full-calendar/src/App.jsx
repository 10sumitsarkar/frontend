import { useState } from 'react'
import './App.css'
import CalendarView from './CalendarView'

function App() {
  return (
    <>
      <div className="App">
      <h2 style={{ textAlign: 'center' }}>My Calendar</h2>
      <CalendarView />
    </div>
    </>
  )
}

export default App
