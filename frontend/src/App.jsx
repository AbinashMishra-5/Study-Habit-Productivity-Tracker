import { useState } from 'react'
import Dashboard from './pages/Dashboard'
import Pomodoro from './pages/Pomodoro'
import './App.css'

export default function App() {
  const [currentView, setCurrentView] = useState('pomodoro')

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-container">
          <h1 className="logo">StudyFocus</h1>
          <div className="nav-links">
            <button 
              className={currentView === 'pomodoro' ? 'active' : ''}
              onClick={() => setCurrentView('pomodoro')}
            >
              Pomodoro
            </button>
            <button 
              className={currentView === 'dashboard' ? 'active' : ''}
              onClick={() => setCurrentView('dashboard')}
            >
              Dashboard
            </button>
          </div>
        </div>
      </nav>
      
      <main>
        {currentView === 'pomodoro' && <Pomodoro />}
        {currentView === 'dashboard' && <Dashboard />}
      </main>
    </div>
  )
}
