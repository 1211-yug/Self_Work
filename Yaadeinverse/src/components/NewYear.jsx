import Header from './Header'
import MemoryWall from './MemoryWall'

function NewYear() {
  return (
    <>
      <div className="confetti-layer" aria-hidden="true">
        {Array.from({ length: 48 }, (_, index) => (
          <i
            className="confetti-piece"
            key={index}
            style={{
              left: `${(index * 37) % 100}%`,
              animationDelay: `${(index % 10) * 100}ms`,
            }}
          />
        ))}
      </div>

      <Header />
      <main>
        <section className="new-year-section">
          <p className="eyebrow">A BRAND NEW BEGINNING</p>
          <h1 className="new-year-title">Happy New Year 2027!</h1>
          <p className="new-year-message">
            May this year bring you joy, new adventures, and moments to remember.
          </p>
        </section>
        <MemoryWall />
      </main>
      <footer>
        <div className="footer-inner">
          <span className="footer-mark" aria-hidden="true">✦</span>
          <p className="footer-wish">
            <strong>Yug Patel</strong> wishes you a wonderful 2027!
          </p>
          <p className="footer-note">Here&apos;s to new beginnings and moments that matter.</p>
        </div>
      </footer>
    </>
  )
}

export default NewYear
