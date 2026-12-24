import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../../api/axios";

import {
  Container,
  Row,
  Col,
  Card,
  Image,
  Badge,
  ListGroup,
  Accordion,
  Button,
} from "react-bootstrap";

const TripDetail = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [trip, setTrip] = useState(null);

  const [selectedImage, setSelectedImage] = useState("");

  const getTripDetail = async () => {
    try {
      const res = await API.get(`/trips/getTripById/${id}`);

      console.log(res.data);
      setTrip(res.data.tripData);
      setSelectedImage(res.data.tripData.image);
    } catch (error) {
      console.log("API Error:", error.response?.data || error.message);
    }
  };
  useEffect(() => {
    getTripDetail();
  }, [id]);

  if (!trip) {
    return <h3 className="text-center mt-5">Loading Trip Detail</h3>;
  }

  return (
    <>
      <Container>
        <Row>
          <Col>
            <Card className="shadow-lg rounded-5">
              <Image
                src={selectedImage || trip.image}
                alt={trip.name}
                className="rounded-5"
                style={{ height: "500px", objectFit: "cover" }}
              />
            </Card>
          </Col>
        </Row>

        {trip.images && trip.images.length > 0 && (
          <Row className="g-3 mt-2">
            {trip.images.map((imgUrl, index) => (
              <Col xs={6} md={3} key={index}>
                <Card
                  onClick={() => setSelectedImage(imgUrl)}
                  className={`shadow-sm rounded-4 overflow-hidden ${
                    selectedImage === imgUrl
                      ? "border border-3 border-success"
                      : "border-0"
                  }`}
                  style={{ cursor: "pointer" }}
                >
                  <Image
                    src={imgUrl}
                    alt={`${trip.name} view ${index + 1}`}
                    className="w-100"
                    style={{ height: "110px", objectFit: "cover" }}
                  />
                </Card>
              </Col>
            ))}
          </Row>
        )}

        <Row>
          <Col lg={8} className="mt-4">
            <h1 className="fst-italic">{trip.name}</h1>

            <h5 className="text-secondary mt-3 fst-italic">
              {trip.destination}
            </h5>

            <div className="d-flex gap-2  mt-3">
              <Badge bg="primary">₹{trip.price}</Badge>

              <Badge bg="secondary">{trip.duration}</Badge>

              <Badge bg="success">{trip.rating}</Badge>

              <Badge bg="warning" text="dark">
                {trip.difficulty}
              </Badge>
            </div>

            <Card className="mt-3 p-3 shadow">
              <h5>Overview</h5>
              <h6>{trip.overview}</h6>
            </Card>

            <Card className="mt-3 p-3 shadow">
              <h5>Highlights</h5>

              <ListGroup variant="flush" className="mt-4">
                {trip.highlights.map((item, index) => {
                  return <ListGroup.Item key={index}>⭐{item}</ListGroup.Item>;
                })}
              </ListGroup>
            </Card>

            <Card className="mt-3 p-3 shadow">
              <h5>Itinerary</h5>

              <Accordion flush>
                {trip.itinerary.map((t, index) => {
                  return (
                    <Accordion.Item eventKey={index} key={index}>
                      <Accordion.Header>
                        Day-{index + 1} - {t.title}{" "}
                      </Accordion.Header>
                      <Accordion.Body>{t.description}</Accordion.Body>
                    </Accordion.Item>
                  );
                })}
              </Accordion>
            </Card>
            <Row>
              <Col lg={6}>
                <Card className="mt-3 p-3 shadow">
                  <h5>Inclisions</h5>

                  <ListGroup variant="flush">
                    {trip.inclusions?.map((item, index) => {
                      return (
                        <ListGroup.Item key={index}>✅{item}</ListGroup.Item>
                      );
                    })}
                  </ListGroup>
                </Card>
              </Col>

              <Col lg={6}>
                <Card className="mt-3 p-3 shadow">
                  <h5>Exclusions</h5>

                  <ListGroup variant="flush">
                    {trip.exclusions?.map((item, index) => {
                      return (
                        <ListGroup.Item key={index}>❎{item}</ListGroup.Item>
                      );
                    })}
                  </ListGroup>
                </Card>
              </Col>
            </Row>

            <Card className="mt-3 p-3 shadow">
              <h5>Best time to visit</h5>
              <h6>{trip.bestTimeToVisit}</h6>
            </Card>

            <Button
              className="mt-3 mb-5"
              variant="outline-secondary"
              onClick={() => navigate(-1)}
            >
              Back to trips
            </Button>
          </Col>

          <Col lg={4} className="mt-5">
            <Card
              className="mt-2 p-3 shadow sticky-top"
              style={{ top: "80px" }}
            >
              <h3>₹ {trip.price} </h3>

              <h5 className="mb-3">{trip.duration}</h5>

              <div className="d-grid gap-2">
                <Button
                  variant="outline-success"
                  onClick={() => navigate(`/booking/${trip._id}`)}
                >
                  Book now
                </Button>
                <Button variant="outline-secondary">Inquiry now </Button>
              </div>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default TripDetail;
