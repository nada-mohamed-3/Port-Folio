import Hero from './sections/Hero'
import Navbar from './components/Navbar'
import TechnicalProficiency from './sections/TechnicalProficiency'
import AboutMe from './sections/AboutMe'
import MyProjects from './sections/MyProjects'
import ContactMe from './sections/ContactMe'
import Footer from './sections/Footer'
import { Toaster } from 'react-hot-toast'

export default function App() {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <TechnicalProficiency/>
      <AboutMe/>
      <MyProjects/>
      <ContactMe/>
      {/* <Footer/> */}
      <Toaster position="top-right" reverseOrder={false} />
    </div>
  )
}
