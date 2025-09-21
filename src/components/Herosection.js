import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { db } from "../firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";

const Herosection = () => {
  const [formData, setFormData] = useState({
    Name: "",
    Email: "",
    checkin: "",
    checkout: "",
    guests: "",
    rooms: ""
  });
  const [successMsg, setSuccessMsg] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "bookings"), { ...formData, createdAt: Timestamp.now() });
      setSuccessMsg("Booking successful!");
      setFormData({Name: "", Email: "", checkin: "", checkout: "", guests: "", rooms: "" });
    } catch (error) {
      console.error("Error adding booking:", error);
    }
  };

  return (
    <div
      style={{
        backgroundImage: "url('/hero-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        position: "relative",
        display: "flex",
        alignItems: "center",
        paddingTop: "100px",
      }}
    >
      {/* Dark overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(12, 12, 12, 0.5)",
          zIndex: 1
        }}
      ></div>

      <Container style={{ position: "relative", zIndex: 2 }}>
        <Row className="align-items-center">
          {/* Left Column: Text */}
          <Col md={6} className="text-white">
            <h1 className="display-08 fw-bold">Thara Marriage Hall</h1>
            <p className="lead">
              The best marriage hall booking site, including recommendations
              for weddings and for finding budget-friendly venues.
            </p>
          </Col>

          {/* Right Column: Booking Form */}
          <Col md={5}>
            <div
              style={{
                backgroundColor: "rgba(255,255,255,0.95)",
                padding: "20px",
                borderRadius: "10px",
                boxShadow: "0 5px 10px rgba(0,0,0,0.3)"
              }}
            >
              <h3 className="text-center mb-1">Book Now</h3>
              {successMsg && (
                <p className="text-success text-center">{successMsg}</p>
              )}
              <Form onSubmit={handleSubmit}>
                 <Form.Group className="mb-1">
  <Form.Label>Name</Form.Label>
  <Form.Control
    type="text"                  // ✅ text type for names
    name="name"                  // ✅ lowercase field name
    value={formData.name || ""}  // ✅ bind to formData.name
    onChange={handleChange}
    required
  />
</Form.Group>

                 <Form.Group className="mb-1">
  <Form.Label>Phone Number</Form.Label>
  <Form.Control
    type="tel"
    name="phone"
    value={formData.phone || ""}
    onChange={handleChange}
    required
    pattern="\d{10}"   // ✅ only 10 digits
    maxLength={10}     // ✅ user can’t type more than 10
  />
</Form.Group>
                <Form.Group className="mb-1">
                  <Form.Label>Check-in</Form.Label>
                  <Form.Control
                    type="date"
                    name="checkin"
                    value={formData.checkin}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-1">
                  <Form.Label>Check-out</Form.Label>
                  <Form.Control
                    type="date"
                    name="checkout"
                    value={formData.checkout}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-1">
                  <Form.Label>Guests</Form.Label>
                  <Form.Control
                    type="number"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
                <Form.Group className="mb-1">
                  <Form.Label>Rooms</Form.Label>
                  <Form.Control
                    type="number"
                    name="rooms"
                    value={formData.rooms}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
                <Button type="submit" className="w-100 btn-primary">
                  Book Now
                </Button>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Herosection;
