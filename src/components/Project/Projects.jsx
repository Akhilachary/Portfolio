import React from 'react'
import "./Project.css"
import projectData from "../../assets/projectData"

const Projects = () => {
  return (
    <div className="projects" id="projects">
      <h1>My Projects</h1>

      <div className="projects-container">
        {projectData.map((project, index) => (
          <div className="project-card" key={index}>
            <img src={project.image} alt={project.title} />

            <h2>{project.title}</h2>
            <p>{project.description}</p>

            <p className="tech"><strong>Tech Stack:</strong> {project.tech}</p>

            <div className="project-links">
              <a href={project.github} target="_blank">GitHub</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Projects
