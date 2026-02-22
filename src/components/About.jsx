import React from "react";
import { Container } from "react-bootstrap";

function About() {
  return (
    <section id="about">
      <Container>
        <div className="section-wrapper">
          <div className="section-line"></div>

          <div>
            <h2 className="section-title">About Me</h2>

            <div className="custom-card">
               <p className="about-greeting">Hi Everyone,</p>
              <p className="about-description"> 
              

I am currently pursuing a vocational degree in Software Application Development at CUSAT, with a strong interest in full-stack development using the MERN stack. I recently completed my Bachelor of Computer Applications (BCA) from MES College, Marampally. I am passionate about learning new technologies and improving my technical skills. My goal is to secure a good position in a reputed company where I can apply my knowledge and continue growing professionally in the field of software development.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default About;