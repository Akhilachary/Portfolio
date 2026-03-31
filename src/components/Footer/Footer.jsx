import "./Footer.css"
import { useState, useEffect } from "react"

const Footer = () => {

  const [show, setShow] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 300)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    })
  }

  return (
    <div className="footer">

      <div className="footer-bottom">

        <div className="footer-socials">
          <a href="https://github.com/Akhilachary" target="_blank" rel="noreferrer">
            <i className="fa-brands fa-github"></i>
          </a>

          <a href="https://linkedin.com/in/akhilamaheshwaram" target="_blank" rel="noreferrer">
            <i className="fa-brands fa-linkedin"></i>
          </a>

          <a href="mailto:maheshwaramakhila03@gmail.com">
            <i className="fa-solid fa-envelope"></i>
          </a>

          <a href="https://leetcode.com/u/Akhila_chary/" target="_blank" rel="noreferrer">
            <i class="fa-brands fa-leetcode"></i>
          </a>

          <a href="https://www.hackerrank.com/profile/Akhilachary" target="_blank" rel="noreferrer">
            <i class="fa-brands fa-hackerrank"></i>
          </a>
        </div>

        <p>© 2026 Akhila Maheshwaram</p>
      </div>

      {/* BACK TO TOP */}
      {show && (
        <div className="back-to-top" onClick={scrollToTop}>
          ↑
        </div>
      )}

    </div>
  )
}

export default Footer