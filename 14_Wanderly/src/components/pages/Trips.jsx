import React from "react";
import { Row, Col, Container, Card, Button } from "react-bootstrap";
import { trips } from "../../data/trip";

const Trips = () => {
  return (
    <Container>
      <Row xs={1} sm={2} md={3} lg={4} className="g-4">
        {trips.map((t) => {
          return (
            <Col>
              <Card className="h-100 ">
                <Card.Img
                  variant="top"
                  src={t.image}
                  style={{
                    height: "210px",
                    objectFit: "cover",
                  }}
                />
                <Card.Body className="text-center">
                  <Card.Title>{t.name}</Card.Title>
                  <Card.Text>{t.overview}</Card.Text>
                  <Button variant="primary">view details</Button>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>
    </Container>
  );
};

export default Trips;
