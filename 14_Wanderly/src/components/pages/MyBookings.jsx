import React, { useEffect, useState } from "react";

import { Container, Row, Col, Card, Badge, Spinner } from "react-bootstrap";

import API from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

const MyBookings = () => {
  const { user } = useAuth();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const getMyBookings = async () => {
    try {
      if (!user?.email) {
        setBookings([]);
        return;
      }

      const res = await API.get(
        `/booking/my-bookings/${encodeURIComponent(user.email)}`,
      );

      setBookings(res.data.bookings || []);
    } catch (error) {
      console.log("API Error:", error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user !== undefined) {
      getMyBookings();
    }
  }, [user]);

  if (loading) {
    return (
      <div className="text-center my-5">
        <Spinner animation="border" />
        <p className="mt-2">Loading Bookings...</p>
      </div>
    );
  }

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">My Bookings</h2>

      {bookings.length === 0 ? (
        <h5 className="text-center text-muted">No Bookings Found</h5>
      ) : (
        <Row className="g-4">
          {bookings.map((booking) => (
            <Col md={6} lg={4} key={booking._id}>
              <Card className="h-100 shadow">
                <Card.Img
                  variant="top"
                  src={booking.tripId?.image}
                  style={{
                    height: "210px",
                    objectFit: "cover",
                  }}
                />

                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <Card.Title>{booking.tripId?.name || "Trip"}</Card.Title>

                    <Badge
                      bg={
                        booking.status === "Confirmed"
                          ? "success"
                          : booking.status === "Cancelled"
                            ? "danger"
                            : "warning"
                      }
                    >
                      {booking.status}
                    </Badge>
                  </div>

                  <p>
                    <strong>Name:</strong> {booking.fullName}
                  </p>

                  <p>
                    <strong>Email:</strong> {booking.email}
                  </p>

                  <p>
                    <strong>Mobile:</strong> {booking.mobile}
                  </p>

                  <p>
                    <strong>Travelers:</strong> {booking.travelers}
                  </p>

                  <p>
                    <strong>Travel Date:</strong>{" "}
                    {booking.travelDate
                      ? new Date(booking.travelDate).toLocaleDateString("en-IN")
                      : "N/A"}
                  </p>

                  <p>
                    <strong>Special Request:</strong>{" "}
                    {booking.specialRequest || "N/A"}
                  </p>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default MyBookings;
