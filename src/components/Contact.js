import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { db } from "../firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [successMsg, setSuccessMsg] = useState("");

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "contacts"), { ...formData, createdAt: Timestamp.now() });
      setSuccessMsg("Message sent successfully!");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Error adding contact:", error);
    }
  };

  return (
    <section id="contact" style={{ padding: "80px 0", backgroundColor: "#000", color: "#fff" }}>
      <Container>
        <h2 className="text-center mb-5" style={{ fontWeight: "bold" }}>Contact Us</h2>
        <Row className="justify-content-center">
          <Col md={6}>
            <Form onSubmit={handleSubmit}>
              {successMsg && <p className="text-success text-center">{successMsg}</p>}
              <Form.Group className="mb-4">
                <Form.Label>Name</Form.Label>
                <Form.Control 
                  type="text" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange} 
                  required 
                  style={{ backgroundColor: "#333", color: "#fff", border: "1px solid #555" }}
                />
              </Form.Group>
              <Form.Group className="mb-5">
                <Form.Label>Email</Form.Label>
                <Form.Control 
                  type="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleChange} 
                  required 
                  style={{ backgroundColor: "#333", color: "#fff", border: "1px solid #555" }}
                />
              </Form.Group>
              <Form.Group className="mb-4">
                <Form.Label>Message</Form.Label>
                <Form.Control 
                  as="textarea" 
                  rows={6} 
                  name="message" 
                  value={formData.message} 
                  onChange={handleChange} 
                  required 
                  style={{ backgroundColor: "#333", color: "#fff", border: "1px solid #555" }}
                />
              </Form.Group>
              <Button type="submit" variant="light" className="w-100">Send Message</Button>
            </Form>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Contact;
