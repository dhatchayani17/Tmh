import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const Footer = () => {
  return (
    <footer style={{ backgroundColor: "#333", color: "#fff", padding: "35px" }}>
      <Container>
        <Row>
          <Col md={4}>
            <h5 style={{ fontWeight: "bold" }}>TMH</h5>
            <p>The best marriage hall booking site, helping you find budget-friendly venues and plan unforgettable weddings.</p>
            </Col>
          <div className="col-md-8 text-md-end">
            <h5 className="mb-1" style={{ fontWeight: "bold" }}>Contact</h5>
            <p className="mb-0">📞 9876543210</p>
            <p className="mb-0">✉️ info.tmh@gmail.com</p>
            <p className="mb-0">📍 Chennai, India</p>
          </div>

        </Row>
        <hr style={{ borderColor: "#080808ff" }} />
        <p className="text-center mb-0"> Thara Marriage Hall. All rights reserved.</p>
      </Container>
    </footer>
  );
};

export default Footer;
