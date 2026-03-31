import "./About.css"

const About = () => {
  return (
    <div className="about" id="about">

      <h1 className="about-title">About Me</h1>

      <div className="about-container">

        {/* LEFT SIDE */}
        <div className="about-left">
          <h2>My, Myself & I</h2>

          <p>
            Hi! I’m a final-year B.Tech student with a strong passion for 
            software development and problem-solving.
          </p>

          <p>
            I specialize in building scalable applications using Java, 
            Spring Boot, and React. I have developed projects like 
            RideWithUs and Quiz Application using microservices architecture.
          </p>

          <p>
            I enjoy writing clean code, designing efficient systems, and 
            continuously improving my technical skills.
          </p>

          <a href="#" className="resume-btn">View Resume</a>
        </div>

        {/* RIGHT SIDE */}
        <div className="about-right">

          <h2>Skills</h2>

          <div className="skills-box">

            <div className="skill-group">
              <h3>Languages</h3>
              <p>Java, JavaScript, SQL</p>
            </div>

            <div className="skill-group">
              <h3>Frontend</h3>
              <p>React.js, HTML5, CSS3</p>
            </div>

            <div className="skill-group">
              <h3>Backend</h3>
              <p>Spring Boot, REST APIs, Microservices</p>
            </div>

            <div className="skill-group">
              <h3>Databases</h3>
              <p>PostgreSQL, MySQL</p>
            </div>

            <div className="skill-group">
              <h3>Tools</h3>
              <p>Git, Postman, VS Code, Eclipse</p>
            </div>

            <div className="skill-group">
              <h3>Core Concepts</h3>
              <p>DSA, OOP, DBMS</p>
            </div>

          </div>

        </div>

      </div>
    </div>
  )
}

export default About