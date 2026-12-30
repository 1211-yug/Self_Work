import Header from './Header'
import Hero from './Hero'

function Home({ timeLeft }) {
  return (
    <>
      <Header />
      <Hero timeLeft={timeLeft} />
    </>
  )
}

export default Home
