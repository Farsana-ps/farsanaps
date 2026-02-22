import React from "react";
import { Container, Row, Col } from "react-bootstrap";

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <Container>
        <h2 className="skills-title ">Skills</h2>

        <Row className="mt-5">

          <Col md={4}>
            <div className="skill-card">
              <h4 className="skill-heading">Frontend</h4>
              <p>HTML</p>
              <p>CSS</p>
              <p>JavaScript</p>
              <p>React.js</p>
            </div>
          </Col>

          <Col md={4}>
            <div className="skill-card">
              <h4 className="skill-heading">Backend</h4>
              <p>Node.js</p>
              <p>Express.js</p>
              <p>MongoDB</p>
            </div>
          </Col>

          <Col md={4}>
            <div className="skill-card">
              <h4 className="skill-heading">Tools</h4>
              <p>Git</p>
              <p>Bootstrap</p>
              <p>VS Code</p>
            </div>
          </Col>

        </Row>
      </Container>
    </section>
  );
}

export default Skills;