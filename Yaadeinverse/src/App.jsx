import { useEffect, useState } from 'react'
import Home from './components/Home'
import NewYear from './components/NewYear'
import './App.css'

const newYearTime = new Date(2027, 0, 1).getTime()

function getCountdown() {
  const now = Date.now()
  const secondsLeft = Math.max(0, Math.ceil((newYearTime - now) / 1000))
  const secondsInDay = 24 * 60 * 60
  const secondsInHour = 60 * 60

  return {
    isNewYear: now >= newYearTime,
    days: Math.floor(secondsLeft / secondsInDay),
    hours: Math.floor((secondsLeft % secondsInDay) / secondsInHour),
    minutes: Math.floor((secondsLeft % secondsInHour) / 60),
    seconds: secondsLeft % 60,
  }
}

function App() {
  const [countdown, setCountdown] = useState(getCountdown)

  useEffect(() => {
    const timerId = setInterval(() => {
      setCountdown(getCountdown())
    }, 1000)

    return () => clearInterval(timerId)
  }, [])

  return (
    <div className="app-shell">
      {countdown.isNewYear ? <NewYear /> : <Home timeLeft={countdown} />}
    </div>
  )
}

export default App
