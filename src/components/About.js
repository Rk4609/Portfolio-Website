import React from "react"
import'./About.css'
const About = () => {
  return (
    <div className="Aboutdiv">
      <h2><b className="bold">About Me</b></h2>
      <p className="para">
        I'm a final year BCA student at JNVU University with a strong interest
        in web development. I love working with React, ASP.NET Core, and
        PostgreSQL. My goal is to become a full stack developer.
      </p>
      <div className="aboutsection">
        <div className="education">
        <h5>Education</h5>
        <p>BCA – JNVU University 2023 – 2025</p>
      </div>
      <div className="skill">
        <h5>Skills</h5>
        <p>HTML, CSS, JavaScript
React, ASP.NET WEB api, PostgreSQL </p>
      </div>
      <div className="learning">
        <h5>Learning</h5>
        <p>Frontend+Backend Development
Logic Building & Clean Code</p>
      </div>
      </div>
      
    </div>
  )
}

export default About