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
import { useAuth } from "../../context/AuthContext";

const Booking = () => {
  const { id } = useParams();
  const { user } = useAuth();

  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(false);

  const [bookingData, setBookingData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    travelers: 1,
    travelDate: "",
    specialRequest: "",
  });

  // Get Trip Details
  const getTrip = async () => {
    try {
      const res = await API.get(`/trips/getTripById/${id}`);

      setTrip(res.data.tripData);
    } catch (error) {
      console.log("Trip API Error:", error.response?.data || error.message);
    }
  };

  useEffect(() => {
    getTrip();
  }, [id]);

  // Firebase User Email
  useEffect(() => {
    if (user) {
      setBookingData((prev) => ({
        ...prev,
        email: user.email || "",
        fullName: user.displayName || prev.fullName,
      }));
    }
  }, [user]);

  // Dynamic Binding
  const handleChange = (field, e) => {
    setBookingData((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  // Submit Booking
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user?.email) {
      alert("Please login first!");
      return;
    }

    if (!trip?._id) {
      alert("Trip details not found!");
      return;
    }

    try {
      setLoading(true);

      const finalData = {
        tripId: trip._id,
        ...bookingData,
        email: user.email.toLowerCase().trim(),
        travelers: Number(bookingData.travelers),
      };

      console.log("Sending Booking Data:", finalData);

      const res = await API.post("/booking/add", finalData);

      console.log("Booking Response:", res.data);

      alert("Booking Successfully!");

      setBookingData({
        fullName: user.displayName || "",
        email: user.email || "",
        mobile: "",
        travelers: 1,
        travelDate: "",
        specialRequest: "",
      });
    } catch (error) {
      console.log("Booking Error:", error.response?.data || error.message);

      alert(error.response?.data?.message || "Booking Failed!");
    } finally {
      setLoading(false);
    }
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
              {/* Full Name */}

              <Form.Group className="mb-3">
                <Form.Label>Full Name</Form.Label>

                <Form.Control
                  type="text"
                  placeholder="Enter your full name"
                  value={bookingData.fullName}
                  onChange={(e) => handleChange("fullName", e)}
                  required
                />
              </Form.Group>

              {/* Email */}

              <Form.Group className="mb-3">
                <Form.Label>Email Address</Form.Label>

                <Form.Control
                  type="email"
                  value={bookingData.email}
                  readOnly
                  required
                />

                <Form.Text className="text-muted">
                  Email automatically fetched from Firebase.
                </Form.Text>
              </Form.Group>

              {/* Mobile */}

              <Form.Group className="mb-3">
                <Form.Label>Mobile Number</Form.Label>

                <Form.Control
                  type="tel"
                  placeholder="Enter mobile number"
                  value={bookingData.mobile}
                  onChange={(e) => handleChange("mobile", e)}
                  required
                />
              </Form.Group>

              <Row>
                {/* Travelers */}

                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Number of Travelers</Form.Label>

                    <Form.Control
                      type="number"
                      min="1"
                      value={bookingData.travelers}
                      onChange={(e) => handleChange("travelers", e)}
                      required
                    />
                  </Form.Group>
                </Col>

                {/* Travel Date */}

                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Travel Date</Form.Label>

                    <Form.Control
                      type="date"
                      value={bookingData.travelDate}
                      onChange={(e) => handleChange("travelDate", e)}
                      min={new Date().toISOString().split("T")[0]}
                      required
                    />
                  </Form.Group>
                </Col>
              </Row>

              {/* Special Request */}

              <Form.Group className="mb-4">
                <Form.Label>Special Request</Form.Label>

                <Form.Control
                  as="textarea"
                  rows={3}
                  placeholder="Any special request?"
                  value={bookingData.specialRequest}
                  onChange={(e) => handleChange("specialRequest", e)}
                />
              </Form.Group>

              {/* Booking Summary */}

              <div className="border rounded-3 p-3 mb-3">
                <h5>Booking Summary</h5>

                <p className="mb-1">Price per person: ₹ {trip.price}</p>

                <p className="mb-1">Travelers: {bookingData.travelers}</p>

                <h5 className="text-success mt-2">
                  Total: ₹ {trip.price * Number(bookingData.travelers)}
                </h5>
              </div>

              {/* Submit */}

              <Button
                type="submit"
                variant="success"
                className="w-100"
                disabled={loading}
              >
                {loading ? "Booking..." : "Confirm Booking"}
              </Button>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Booking;
