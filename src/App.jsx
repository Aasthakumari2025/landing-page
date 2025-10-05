import { Route, Routes } from "react-router-dom"
import Home from "./components/Home"
import Program from "./components/Program"
import About from "./components/About"
import Campus from "./components/Campus"
import Testimonial from "./components/Testimonial"
import Contact from "./components/Contact"
import Footer from "./components/Footer"



function App() {
  

  return (
    <>
    <Home/>
    <Program/>
    <About/>
    <Campus/>
    <Testimonial/>
    <Contact/>
    <Footer/>
    </>
  )
}

export default App
