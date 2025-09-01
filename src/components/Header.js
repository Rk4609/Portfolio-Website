import React from "react"
import "./Header.css"
const Header = () => {
  return (
    <div className="div1">
      <h1><b className="name">Hi, I'm Rakesh Jangid</b></h1>

      <p id="id">Aspiring Full Stack Developer</p>
      <div className="header">
        <a href="#Project" className="btn btn-light"><b>View Projects</b></a>
      <a href="#Contact" className="btn btn-light"><b>Contact Me</b> </a>
      </div>
      

    </div>
  )
}

export default Header
