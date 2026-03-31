import React, { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import "./Hero.css"

const roles = [
  "Software Developer",
  "Frontend Developer",
  "Java Developer",
  "Fullstack Developer"
]

const Hero = () => {

  const navigate = useNavigate()

  // Typing states
  const [text, setText] = useState("")
  const [index, setIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)

  // Greeting state
  const [greeting, setGreeting] = useState("")

  // Typing effect
  useEffect(() => {
    if (charIndex < roles[index].length) {
      const timeout = setTimeout(() => {
        setText(prev => prev + roles[index][charIndex])
        setCharIndex(charIndex + 1)
      }, 100)

      return () => clearTimeout(timeout)
    } else {
      setTimeout(() => {
        setText("")
        setCharIndex(0)
        setIndex((index + 1) % roles.length)
      }, 1500)
    }
  }, [charIndex, index])

  // Dynamic greeting
  useEffect(() => {
    const hour = new Date().getHours()

    if (hour < 12) setGreeting("Good Morning")
    else if (hour < 18) setGreeting("Good Afternoon")
    else setGreeting("Good Evening")
  }, [])

  return (
    <div className="hero fade-in" id="home">

      <h3>{greeting} </h3>

      <h1>
        Hi, I’m <span>Akhila Maheshwaram</span>
      </h1>

      <h2 className="typing">
        {text}
        <span className="cursor">|</span>
      </h2>

      <p>
        Passionate developer skilled in building scalable web applications 
        using Java, Spring Boot, and React. I love solving problems and 
        creating impactful digital experiences.
      </p>

      <div className="hero-buttons">

        <button 
          onClick={() => navigate("/contact")} 
          className="hero-connect"
        >
          Contact Me
        </button>

       <a 
        href="https://drive.google.com/file/d/1B0b-3kdqKUDUC-s0U-G1kyAR2OTLM9AP/preview"
        target="_blank"
        rel="noopener noreferrer"
        className="hero-resume"
      >
        View Resume
      </a>

      </div>

    </div>
  )
}

export default Hero