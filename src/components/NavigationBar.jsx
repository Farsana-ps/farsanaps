import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function NavigationBar() {
  return (
    <Navbar expand="lg" fixed="top" className="custom-navbar">
      <Container>

        <Navbar.Brand href="#home" className="brand-name">
          
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          
          {/* LEFT LINKS */}
          <Nav className="me-auto nav-links">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#skills">Skills</Nav.Link>
            <Nav.Link href="#projects">Projects</Nav.Link>
            <Nav.Link href="#contact">Contact</Nav.Link>
          </Nav>

          {/* RIGHT SIDE ICONS */}
          <Nav className="social-icons">
            <Nav.Link
              href="https://github.com/Farsana-ps"
              target="_blank"
            >
              <FaGithub />
            </Nav.Link>

            <Nav.Link
              href="https://linkedin.com/in/farsana-p-s-8a6000383"
              target="_blank"
            >
              <FaLinkedin />
            </Nav.Link>
          </Nav>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavigationBar;