import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Service from './components/Service'
import { useTheme } from './hooks/useTheme'

/**
 * App — top-level layout.
 *
 * Owns the light/dark theme state and passes it down to the Navbar
 * so the toggle can live right in the header.
 */
function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Service />
      </main>
    </>
  )
}

export default App
