import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Credentials from './components/Credentials'
import Service from './components/Service'
import Contact from './components/Contact'
import WhatsAppButton from "./components/WhatsAppButton";
import { useTheme } from './hooks/useTheme.js'

function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main>
        <Hero />
        <About />
        <Credentials />
        <Service />
        <Contact />
        <WhatsAppButton />
      </main>
    </>
  )
}

export default App