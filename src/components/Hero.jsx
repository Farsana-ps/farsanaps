import React from "react";
import { Container, Button } from "react-bootstrap";

function Hero() {
  return (
    <section className="hero" id="home">
      <Container className="hero-container">
        <div className="hero-box text-center">
          <h1 className="hero-name">
            Hi, I'm <span className="highlight-name">Farsana P S</span>
          </h1>

          <p className="hero-title">
           Software Development Student
          </p>

          <p className="hero-description">
            I’m a passionate MERN Stack Developer focused on building modern,
            scalable, and user-friendly web applications. Always eager to learn
            and grow, I’m excited to build meaningful digital experiences.
            Let’s create something great together!
          </p>
<br />  
          <div>
            <a href="/Farsana-Resume.pdf" target="_blank" rel="noopener noreferrer">
              <Button className="modern-btn custom-resume-btn">
  View Resume
</Button>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;