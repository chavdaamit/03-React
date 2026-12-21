import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Container,
  Card,
  Row,
  Col,
  Image,
  Form,
  Button,
} from "react-bootstrap";

import API from "../../api/axios";

const Booking = () => {
  const { id } = useParams();

  const [trip, setTrip] = useState(null);

  const [bookingData, setBookingData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    travelers: 1,
    travelDate: "",
    specialRequest: "",
  });

  const getTrip = async () => {
    try {
      const res = await API.get(`/getTripById/${id}`);
      setTrip(res.data.tripData);
    } catch (error) {
      console.log("API Error:", error);
    }
  };

  useEffect(() => {
    getTrip();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setBookingData({
      ...bookingData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log({
      tripId: trip._id,
      ...bookingData,
    });

    alert("Booking Details Submitted Successfully!");
  };

  if (!trip) {
    return <h3 className="text-center mt-5">Loading Booking...</h3>;
  }

  return (
    <Container className="py-5">
      <h2 className="text-center mb-4">Book Your Trip</h2>

      <Row className="justify-content-center g-4">
        {/* Trip Details */}

        <Col lg={5}>
          <Card className="shadow-lg rounded-4 p-3">
            <Image
              src={trip.image}
              alt={trip.name}
              style={{
                height: "250px",
                objectFit: "cover",
              }}
              className="rounded-4"
            />

            <Card.Body>
              <h3>{trip.name}</h3>

              <h5 className="text-secondary">{trip.destination}</h5>

              <h4 className="text-success mt-3">₹ {trip.price}</h4>

              <p>{trip.duration}</p>
            </Card.Body>
          </Card>
        </Col>

        {/* Booking Form */}

        <Col lg={7}>
          <Card className="shadow-lg rounded-4 p-4">
            <h3 className="mb-4">Booking Information</h3>

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Full Name</Form.Label>

                <Form.Control
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={bookingData.fullName}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email Address</Form.Label>

                <Form.Control
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={bookingData.email}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Mobile Number</Form.Label>

                <Form.Control
                  type="tel"
                  name="mobile"
                  placeholder="Enter mobile number"
                  value={bookingData.mobile}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Number of Travelers</Form.Label>

                    <Form.Control
                      type="number"
                      name="travelers"
                      min="1"
                      value={bookingData.travelers}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Travel Date</Form.Label>

                    <Form.Control
                      type="date"
                      name="travelDate"
                      value={bookingData.travelDate}
                      onChange={handleChange}
                      min={new Date().toISOString().split("T")[0]}
                      required
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-4">
                <Form.Label>Special Request</Form.Label>

                <Form.Control
                  as="textarea"
                  rows={3}
                  name="specialRequest"
                  placeholder="Any special request?"
                  value={bookingData.specialRequest}
                  onChange={handleChange}
                />
              </Form.Group>

              <div className="border rounded-3 p-3 mb-3">
                <h5>Booking Summary</h5>

                <p className="mb-1">Price per person: ₹ {trip.price}</p>

                <p className="mb-1">Travelers: {bookingData.travelers}</p>

                <h5 className="text-success mt-2">
                  Total: ₹ {trip.price * Number(bookingData.travelers)}
                </h5>
              </div>

              <Button type="submit" variant="success" className="w-100">
                Confirm Booking
              </Button>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Booking;
