import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

const servicesData = [
  { 
    title: "Travel Planning", 
    icon: "🚗", 
    description: "Planning a destination wedding?<br />Let us organize travel and logistics seamlessly." 
  },
  { 
    title: "Catering", 
    icon: "🍽️", 
    description: "Delicious cuisine for your special day.<br />Customized menus to suit every taste." 
  },
  { 
    title: "DJ Setup", 
    icon: "🎵", 
    description: "Keep your guests dancing all night.<br />Professional DJs for an unforgettable celebration." 
  },
  { 
    title: "Photography", 
    icon: "📸", 
    description: "Capture every beautiful moment.<br />Expert photographers ensure memories last forever." 
  },
  { 
    title: "Beauty & Makeup", 
    icon: "💄", 
    description: "Look flawless on your big day.<br />Professional makeup for bride and guests alike." 
  },
  { 
    title: "Amenities", 
    icon: "🏛️", 
    description: "Comfortable halls with top facilities.<br />Everything you need for a perfect event." 
  }
];

const Services = () => {
  return (
    <section style={{ padding: "60px 0",backgroundColor: "rgba(0, 0, 0, 1)"}}>
      <Container>
        <h2 className="text-center mb-5" style={{ fontWeight: "bold", color: "white" }} > Our Services  </h2>
        <Row>
          {servicesData.map((service, idx) => (
            <Col md={4} className="mb-4" key={idx}>
              <Card style={{ border: "none", textAlign: "center", boxShadow: "0 5px 20px rgba(0,0,0,0.1)" }}>
                <Card.Body>
                  <div style={{ fontSize: "40px", marginBottom: "15px" }}>{service.icon}</div>
                  <Card.Title style={{ fontWeight: "bold" }}>{service.title}</Card.Title>
                  <Card.Text
                    style={{ color: "#555" }}
                    dangerouslySetInnerHTML={{ __html: service.description }}
                  />
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Services;
