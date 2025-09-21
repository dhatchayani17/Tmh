import React, { useState } from "react";
import { Container, Row, Col, Card, Button, Form, Modal } from "react-bootstrap";
import { db } from "../firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";

const roomsData = [
  { 
    name: "Wedding Hall", 
    price: "₹30,000/day", 
    description: "Spacious indoor hall perfect for traditional weddings.",
    image: "weddinghall.jpg" 
  },
  { 
    name: "Outdoor Wedding", 
    price: "₹40,000/day", 
    description: "Beautiful outdoor setting ideal for a dreamy wedding ceremony.",
    image: "outdoorwedding.jpg" 
  },
  { 
    name: "Private Events", 
    price: "₹25,000/day", 
    description: "Intimate spaces for birthdays, anniversaries, and small gatherings.",
    image: "privateevent.jpg" 
  },
  { 
    name: "Terrace Celebrations", 
    price: "₹35,000/day", 
    description: "Open terrace with scenic views, perfect for parties and receptions.",
    image: "terrace.jpg" 
  }
];

const Rooms = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState("");
  const [formData, setFormData] = useState({ name: "", phone: "", guests: "", rooms: "" });
  const [successMsg, setSuccessMsg] = useState("");

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "bookings"), { ...formData, roomType: selectedRoom, createdAt: Timestamp.now() });
      setSuccessMsg("Booking successful!");
      setFormData({ name: "", phone: "", guests: "", rooms: "" });
      setShowModal(false);
    } catch (error) {
      console.error("Booking failed:", error);
    }
  };

  const openModal = (roomName) => {
    setSelectedRoom(roomName);
    setShowModal(true);
  };

  return (
    <section style={{ padding: "90px 0", backgroundColor: "rgba(0,0,0,1)" }}>
      <Container>
        <h2 className="text-center mb-5" style={{ fontWeight: "bold", color: "white" }}>Our Venues</h2>

        <Row>
          {roomsData.map((room, idx) => (
            <Col md={3} className="mb-4" key={idx}>
              <Card style={{ border: "none", boxShadow: "0 5px 20px rgba(0,0,0,0.1)" }}>
                <Card.Img variant="top" src={room.image} style={{ height: "200px", objectFit: "cover" }} />
                <Card.Body>
                  <Card.Title style={{ fontWeight: "bold" }}>{room.name}</Card.Title>
                  <Card.Text style={{ color: "#555" }}>{room.description}</Card.Text>
                  <p style={{ fontWeight: "bold", marginBottom: "15px" }}>{room.price}</p>
                  <Button variant="primary" className="w-100" onClick={() => openModal(room.name)}>Book Now</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Modal Booking Form */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Book {selectedRoom}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-2">
              <Form.Label>Name</Form.Label>
              <Form.Control type="text" name="name" value={formData.name} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Phone</Form.Label>
              <Form.Control type="tel" name="phone" value={formData.phone} onChange={handleChange}  pattern="\d{10}" maxLength={10} required />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Guests</Form.Label>
              <Form.Control type="number" name="guests" value={formData.guests} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Rooms</Form.Label>
              <Form.Control type="number" name="rooms" value={formData.rooms} onChange={handleChange} required />
            </Form.Group>
            <Button type="submit" className="w-100 mt-2">Confirm Booking</Button>
          </Form>
        </Modal.Body>
      </Modal>
    </section>
  );
};

export default Rooms;
