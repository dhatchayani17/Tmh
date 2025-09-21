import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const AboutUs = () => {
  return (
    <section style={{ backgroundColor: "rgba(0, 0, 0, 1)", padding: "100px"}}>
      <Container>
        <Row className="align-items-center">
          {/* Left Column: Text */}
          <Col md={6} style={{ paddingRight: "50px" }}>
            <h2 style={{ fontWeight: "bold", color: "#efe5e5ff" }}>About Us</h2>
            <h3 style={{ marginBottom: "30px", color: "#fdf3f3ff" }}>A Budget Hall</h3>
            <p style={{ fontSize: "1.1rem", lineHeight: "1.6", color: "#f8f0f0ff" }}>
              TMH is a leading online marriage hall booking site. We’re passionate about celebrations. 
              Every day, we inspire and reach millions of couples across 90 local websites in 41 languages. 
              So when it comes to booking the perfect marriage hall, banquet hall, wedding venue, or celebration 
              space, we’ve got you covered.
            </p>
          </Col>

          {/* Right Column: Image */}
          <Col md={6}>
            <img
              src="/img1.jpg"  // Place this image inside public folder
              alt="Thara Marriage Hall"
              style={{
                width: "80%",
                borderRadius: "10px",
                boxShadow: "0 5px 20px rgba(0,0,0,0.2)"
              }}
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default AboutUs;
