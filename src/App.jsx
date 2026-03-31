import { Route, Routes } from "react-router-dom"
import About from "./components/About/About"
import Certificate from "./components/Certificates/Certificate"
import Contact from "./components/Contact/Contact"
import Footer from "./components/Footer/Footer"
import Hero from "./components/Hero/Hero"
import Navbar from "./components/Navbar/Navbar"
import Projects from "./components/Project/Projects"
import "./index.css"

const App = () => {
  return (
    <>
    <Navbar/>
    <Routes>
        <Route path="/" element={<Hero/>} />
        <Route path="/about" element={<About/>}/>
        <Route path="/projects" element={<Projects/>}/>
        <Route path="/certificates" element={<Certificate/>}/>
        <Route path="/contact" element={<Contact/>}/>
    </Routes>
    <Footer/>
    </>
  )
}

export default App
