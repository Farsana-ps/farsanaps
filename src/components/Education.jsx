import React from "react";
import { Container } from "react-bootstrap";

function Education() {
  return (
    <section id="education" className="education-section">
      <Container>
        <h2 className="education-title ">Education</h2>

        <div className="education-timeline">

          {/* Education Item 1 */}
          <div className="education-item">
            <div className="education-content">
              <h4>M.Voc in Software Application Development</h4>
              <p className="education-institution">
                Cochin University of Science and Technology (CUSAT)
              </p>
              <p className="education-year">2025 – Present</p>
            </div>
          </div>

          {/* Education Item 2 */}
          <div className="education-item">
            <div className="education-content">
              <h4>Bachelor of Computer Applications (BCA)</h4>
              <p className="education-institution">
                (MES College, Marampally)
              </p>
              <p className="education-year">2022 – 2025</p>
            </div>
          </div>

          {/* Education Item 3 */}
          <div className="education-item">
            <div className="education-content">
              <h4>Higher Secondary Education</h4>
              <p className="education-institution">
                (St. Mary's Higher Secondary School, Morakkala)
              </p>
              <p className="education-year">2020 – 2022</p>
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}

export default Education;