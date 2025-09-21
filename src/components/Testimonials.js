import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

const testimonialsData = [
  {
    name: "Ravi & Priya",
    feedback: "Thara Marriage Hall made our wedding unforgettable! Everything was perfect and hassle-free.",
    image: "couple1.jpg"
  },
  {
    name: "Anita & Karan",
    feedback: "Excellent service and beautiful venues. Our guests were impressed and happy!",
    image: "couple2.jpg"
  },
  {
    name: "Sneha & Arjun",
    feedback: "From booking to the big day, everything was seamless. Highly recommend TMH!",
    image: "couple3.jpg"
  }
];

const Testimonials = () => {
  return (
    <section style={{ padding: "60px 0", backgroundColor: "#000000ff", color: "#fff" }}>
      <Container>
        <h2 className="text-center mb-5" style={{ fontWeight: "bold" }}>What Our Clients Say</h2>
        <Row>
          {testimonialsData.map((testimonial, idx) => (
            <Col md={4} className="mb-4" key={idx}>
              <Card style={{ border: "none", backgroundColor: "#495057", color: "#fff", textAlign: "center", boxShadow: "0 5px 20px rgba(0,0,0,0.2)" }}>
                <Card.Img 
                  variant="top" 
                  src={testimonial.image} 
                  style={{ width: "120px", height: "120px", borderRadius: "50%", objectFit: "cover", margin: "20px auto 10px" }} 
                />
                <Card.Body>
                  <Card.Text style={{ fontStyle: "italic" }}>{testimonial.feedback}</Card.Text>
                  <Card.Title style={{ fontWeight: "bold", marginTop: "15px" }}>{testimonial.name}</Card.Title>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Testimonials;
