import React, { useEffect, useState } from "react";
import { Row, Col, Container, Card, Button } from "react-bootstrap";
// import { trips } from "../../data/trip";
import API from "../../api/axios";
import { useNavigate } from "react-router-dom";
const Trips = () => {
  const [trips, setTrips] = useState([]);

  const navigate = useNavigate();

  const getAllTrips = async () => {
    try {
      const res = await API.get("/trips/getAllTrip");

      setTrips(res.data.trips);
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    getAllTrips();
  }, []);

  return (
    <Container>
      <Row xs={1} sm={2} md={3} lg={4} className="g-4">
        {trips.map((t) => {
          return (
            <Col key={t._id}>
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
                  <Button
                    variant="primary"
                    onClick={() => navigate(`/tripDetails/${t._id}`)}
                  >
                    view details
                  </Button>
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
