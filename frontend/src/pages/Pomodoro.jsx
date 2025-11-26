import { useState, useEffect, useRef } from 'react'
import './Pomodoro.css'

export default function Pomodoro() {
  const [mode, setMode] = useState('pomodoro') // pomodoro, shortBreak, longBreak
  const [timeLeft, setTimeLeft] = useState(25 * 60)
  const [isActive, setIsActive] = useState(false)
  const intervalRef = useRef(null)

  const durations = {
    pomodoro: 25 * 60,
    shortBreak: 5 * 60,
    longBreak: 15 * 60
  }

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(time => {
          if (time <= 1) {
            setIsActive(false)
            playSound()
            return 0
          }
          return time - 1
        })
      }, 1000)
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isActive, timeLeft])

  const playSound = () => {
    // Browser notification or audio can be added here
    if (Notification.permission === 'granted') {
      new Notification('Time is up!', { body: 'Take a break or start next session' })
    }
  }

  const switchMode = (newMode) => {
    setMode(newMode)
    setTimeLeft(durations[newMode])
    setIsActive(false)
  }

  const toggleTimer = () => {
    if (Notification.permission === 'default') {
      Notification.requestPermission()
    }
    setIsActive(!isActive)
  }

  const resetTimer = () => {
    setIsActive(false)
    setTimeLeft(durations[mode])
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
  }

  const getBgClass = () => {
    if (mode === 'pomodoro') return 'bg-pomodoro'
    if (mode === 'shortBreak') return 'bg-short'
    return 'bg-long'
  }

  return (
    <div className={`pomodoro-container ${getBgClass()}`}>
      <div className="timer-card">
        <div className="mode-selector">
          <button 
            className={mode === 'pomodoro' ? 'active' : ''}
            onClick={() => switchMode('pomodoro')}
          >
            Pomodoro
          </button>
          <button 
            className={mode === 'shortBreak' ? 'active' : ''}
            onClick={() => switchMode('shortBreak')}
          >
            Short Break
          </button>
          <button 
            className={mode === 'longBreak' ? 'active' : ''}
            onClick={() => switchMode('longBreak')}
          >
            Long Break
          </button>
        </div>

        <div className="timer-display">
          {formatTime(timeLeft)}
        </div>

        <div className="timer-controls">
          <button className="start-btn" onClick={toggleTimer}>
            {isActive ? 'PAUSE' : 'START'}
          </button>
          <button className="reset-btn" onClick={resetTimer}>
            RESET
          </button>
        </div>

        <div className="timer-info">
          <p>#{1}</p>
          <p>Time to focus!</p>
        </div>
      </div>

      <div className="tasks-section">
        <h3 className="tasks-title">Tasks</h3>
        <div className="tasks-list">
          <div className="empty-tasks">
            <p>Add tasks from the Dashboard</p>
          </div>
        </div>
      </div>
    </div>
  )
}
