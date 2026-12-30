import { useEffect, useRef, useState } from 'react'
import Countdown from './Countdown'

function Hero({ timeLeft }) {
  const imageInputRef = useRef(null)
  const imageUrlRef = useRef('')
  const [imageUrl, setImageUrl] = useState('')

  useEffect(() => {
    return () => {
      if (imageUrlRef.current) URL.revokeObjectURL(imageUrlRef.current)
    }
  }, [])

  function chooseImage(event) {
    const file = event.target.files?.[0]
    if (!file) return

    if (imageUrlRef.current) URL.revokeObjectURL(imageUrlRef.current)
    const url = URL.createObjectURL(file)
    imageUrlRef.current = url
    setImageUrl(url)
  }

  return (
    <main>
      <section className="hero-section">
        <div className="hero-content">
          <p className="eyebrow">A FRESH START AWAITS</p>
          <h1>
            Goodbye 2026,
            <span>Hello 2027</span>
          </h1>
          <p className="subtitle">A new year is just around the corner.</p>
          <Countdown timeLeft={timeLeft} />
        </div>

        <button
          className={`image-upload${imageUrl ? ' has-image' : ''}`}
          type="button"
          onClick={() => imageInputRef.current?.click()}
          aria-label={imageUrl ? 'Change header photo' : 'Add a header photo'}
          style={imageUrl ? { backgroundImage: `url("${imageUrl}")` } : undefined}
        >
          {!imageUrl && (
            <span>
              <strong>Add a photo</strong>
              <small>Choose a favorite moment from your device</small>
            </span>
          )}
        </button>
        <input
          ref={imageInputRef}
          className="hidden-input"
          type="file"
          accept="image/*"
          onChange={chooseImage}
        />
      </section>

      <footer>
        <div className="footer-inner">
          <span className="footer-mark" aria-hidden="true">✦</span>
          <p className="footer-wish">
            <strong>Yug Patel</strong> is counting down to 2027.
          </p>
          <p className="footer-note">Here&apos;s to new beginnings and moments that matter.</p>
        </div>
      </footer>
    </main>
  )
}

export default Hero
