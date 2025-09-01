import React from "react"
import "./Project.css"
const Project = () => {
  return (
    <div>
      <h2 className="head"><b>My Projects</b></h2>
      <div className="project">
        <section id="Project">
          <div className="card-section">
            <h5>Student Management System</h5>
            <p>
              Full Stack App using React + ASP.NET Core Web API + PostgreSQL.
            </p>
            <a
              href="https://github.com/Rk4609/Student-Management-System"
              className="btn btn-primary"
            >
              View on Github
            </a>
          </div>
        </section>
        <section id="Contact">
          <div className="card-section">
            <h5>Portfolio Website</h5>
            <p>
              Personal portfolio made with React and Bootstrap. Fully
              responsive.
            </p>
            <a href="#" className="btn btn-primary">
              View on Github
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Project
