import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Products from './components/Products'
import About from './components/About'
import Clients from './components/Clients'
import WhyUs from './components/WhyUs'
import Press from './components/Press'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0c0f0a]">
      <Navbar />
      <Hero />
      <Stats />
      <Products />
      <About />
      <Clients />
      <WhyUs />
      <Press />
      <Contact />
      <Footer />
    </div>
  )
}
