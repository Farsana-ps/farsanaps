import React from "react";
import { Container, Row, Col } from "react-bootstrap";

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <Container>
        <h2 className="projects-title text-center">Projects</h2>

        <Row className="mt-5 g-4">

          {/* Project 1 */}
          <Col md={6}>
            <div className="project-card">
              <h4 className="project-name">
                MERN To-Do List Application
              </h4>

              <p className="tech-stack">
                <strong>Tech Stack:</strong> React.js, Node.js, Express.js, MongoDB
              </p>

              <ul className="project-points">
                <li>Developed a full-stack task management application with complete CRUD functionality.</li>
                <li>Designed and implemented RESTful APIs using Express.js.</li>
                <li>Integrated MongoDB for efficient data storage and retrieval.</li>
                <li>Implemented task creation, editing, updating, and deletion features.</li>
                <li>Built a responsive and user-friendly interface using React.js.</li>
              </ul>
            </div>
          </Col>

          {/* Project 2 */}
          <Col md={6}>
            <div className="project-card">
              <h4 className="project-name">
                Calculator Application
              </h4>

              <p className="tech-stack">
                <strong>Tech Stack:</strong> HTML, CSS, JavaScript
              </p>

              <ul className="project-points">
                <li>Developed a fully functional calculator using DOM manipulation.</li>
                <li>Implemented arithmetic operations with dynamic UI updates.</li>
                <li>Designed a responsive and interactive user interface.</li>
              </ul>
            </div>
          </Col>

        </Row>
      </Container>
    </section>
  );
}

export default Projects;