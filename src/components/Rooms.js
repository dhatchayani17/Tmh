import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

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
  return (
    <section style={{ padding: "90px 0", backgroundColor: "rgba(0, 0, 0, 1)"}}>
      <Container>
        <h2 className="text-center mb-5"  style={{ fontWeight: "bold", color: "white" }} > Our Venues </h2>

        <Row>
          {roomsData.map((room, idx) => (
            <Col md={3} className="mb-4" key={idx}>
              <Card style={{ border: "none", boxShadow: "0 5px 20px rgba(0,0,0,0.1)" }}>
                <Card.Img 
                  variant="top" 
                  src={room.image} 
                  style={{ height: "200px", objectFit: "cover" }} 
                />
                <Card.Body>
                  <Card.Title style={{ fontWeight: "bold" }}>{room.name}</Card.Title>
                  <Card.Text style={{ color: "#555" }}>{room.description}</Card.Text>
                  <p style={{ fontWeight: "bold", marginBottom: "15px" }}>{room.price}</p>
                  <Button variant="primary" className="w-100">Book Now</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Rooms;
