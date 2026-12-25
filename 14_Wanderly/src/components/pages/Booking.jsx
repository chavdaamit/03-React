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
  Spinner,
} from "react-bootstrap";

import API from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

import { db } from "../../firebase/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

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
      console.log("Trip Error:", error.response?.data || error.message);
    }
  };

  useEffect(() => {
    getTrip();
  }, [id]);

  // Get Firebase User
  useEffect(() => {
    if (user) {
      setBookingData((prev) => ({
        ...prev,
        email: user.email || "",
        fullName: user.displayName || prev.fullName,
      }));
    }
  }, [user]);

  // Handle Change
  const handleChange = (field, e) => {
    setBookingData((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  // Submit Booking
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user?.uid || !user?.email) {
      alert("Please Login First!");
      return;
    }

    if (!trip?._id) {
      alert("Trip Not Found!");
      return;
    }

    try {
      setLoading(true);

      // Booking Data
      const finalData = {
        tripId: trip._id,
        userId: user.uid,
        fullName: bookingData.fullName.trim(),
        email: user.email.toLowerCase().trim(),
        mobile: bookingData.mobile.trim(),
        travelers: Number(bookingData.travelers),
        travelDate: bookingData.travelDate,
        specialRequest: bookingData.specialRequest,
      };

      // STEP 1: Save Booking in MongoDB
      const mongoResponse = await API.post("/booking/add", finalData);

      console.log("MongoDB Response:", mongoResponse.data);

      // STEP 2: Get MongoDB Booking ID
      const mongoBookingId = mongoResponse.data.booking._id;

      if (!mongoBookingId) {
        throw new Error("MongoDB Booking ID not received!");
      }

      console.log("MongoDB Booking ID:", mongoBookingId);

      // STEP 3: Prepare Firestore Data
      const firestoreData = {
        userId: user.uid,

        mongoBookingId: String(mongoBookingId),

        tripId: trip._id,

        fullName: bookingData.fullName.trim(),
        email: user.email.toLowerCase().trim(),
        mobile: bookingData.mobile.trim(),

        travelers: Number(bookingData.travelers),

        travelDate: bookingData.travelDate,

        specialRequest: bookingData.specialRequest,

        tripName: trip.name,
        destination: trip.destination,
        image: trip.image,

        price: Number(trip.price),

        totalPrice: Number(trip.price) * Number(bookingData.travelers),

        status: "Pending",

        createdAt: serverTimestamp(),
      };

      // STEP 4: Save Booking in Firestore
      const firestoreResponse = await addDoc(
        collection(db, "bookings"),
        firestoreData,
      );

      console.log("Firestore Document ID:", firestoreResponse.id);

      console.log("MongoDB Booking ID:", mongoBookingId);

      // Success Message
      alert("Booking Successfully Saved in MongoDB and Firestore!");

      // Reset Form
      setBookingData({
        fullName: user.displayName || "",
        email: user.email || "",
        mobile: "",
        travelers: 1,
        travelDate: "",
        specialRequest: "",
      });
    } catch (error) {
      console.log("Booking Error:", error);

      console.log("Backend Error:", error.response?.data);

      alert(
        error.response?.data?.message || error.message || "Booking Failed!",
      );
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
                  value={bookingData.fullName}
                  onChange={(e) => handleChange("fullName", e)}
                  required
                />
              </Form.Group>

              {/* Email */}
              <Form.Group className="mb-3">
                <Form.Label>Email Address</Form.Label>

                <Form.Control type="email" value={bookingData.email} readOnly />
              </Form.Group>

              {/* Mobile */}
              <Form.Group className="mb-3">
                <Form.Label>Mobile Number</Form.Label>

                <Form.Control
                  type="tel"
                  value={bookingData.mobile}
                  onChange={(e) => handleChange("mobile", e)}
                  pattern="[0-9]{10}"
                  maxLength={10}
                  required
                />
              </Form.Group>

              <Row>
                {/* Travelers */}
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Travelers</Form.Label>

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
                      min={new Date().toISOString().split("T")[0]}
                      value={bookingData.travelDate}
                      onChange={(e) => handleChange("travelDate", e)}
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
                  value={bookingData.specialRequest}
                  onChange={(e) => handleChange("specialRequest", e)}
                />
              </Form.Group>

              {/* Booking Summary */}
              <div className="border rounded-3 p-3 mb-3">
                <h5>Booking Summary</h5>

                <p>Price: ₹ {trip.price}</p>

                <p>Travelers: {bookingData.travelers}</p>

                <h5 className="text-success">
                  Total: ₹ {Number(trip.price) * Number(bookingData.travelers)}
                </h5>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="success"
                className="w-100"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Spinner size="sm" className="me-2" />
                    Booking...
                  </>
                ) : (
                  "Confirm Booking"
                )}
              </Button>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Booking;
