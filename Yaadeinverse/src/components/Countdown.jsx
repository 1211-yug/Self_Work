function formatTime(number) {
  return String(number).padStart(2, '0')
}

function Countdown({ timeLeft }) {
  return (
    <div className="countdown">
      <div className="time-card">
        <strong>{formatTime(timeLeft.days)}</strong>
        <span>Days</span>
      </div>
      <div className="time-card">
        <strong>{formatTime(timeLeft.hours)}</strong>
        <span>Hours</span>
      </div>
      <div className="time-card">
        <strong>{formatTime(timeLeft.minutes)}</strong>
        <span>Minutes</span>
      </div>
      <div className="time-card">
        <strong>{formatTime(timeLeft.seconds)}</strong>
        <span>Seconds</span>
      </div>
    </div>
  )
}

export default Countdown
