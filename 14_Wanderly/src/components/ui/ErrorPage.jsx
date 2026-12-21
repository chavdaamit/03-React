import { Container, Row, Col, Button, Card } from "react-bootstrap";
import { Link, useRouteError } from "react-router-dom";

const ErrorPage = () => {
  const error = useRouteError();
  const status = error?.status || 404;
  const is404 = status === 404;

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center py-3"
      style={{
        background: "linear-gradient(135deg, #e0e7ff, #f8fafc, #ede9fe)",
      }}
    >
      <Container>
        <Row className="justify-content-center">
          <Col lg={7} md={9} sm={11}>
            <Card
              className="border-0 shadow-lg rounded-4 text-center p-3 p-md-4"
              style={{
                background: "rgba(255,255,255,0.95)",
              }}
            >
              <Card.Body className="p-2">
                {/* Error Icon */}
                <div className="mb-3">
                  <span
                    className="d-inline-flex align-items-center justify-content-center rounded-circle bg-danger bg-opacity-10 text-danger"
                    style={{
                      width: "55px",
                      height: "55px",
                      fontSize: "27px",
                    }}
                  >
                    !
                  </span>
                </div>

                {/* Error Number */}
                <h1
                  className="fw-bold mb-0"
                  style={{
                    fontSize: "clamp(75px, 12vw, 110px)",
                    color: "#4f46e5",
                    lineHeight: 1,
                  }}
                >
                  {status}
                </h1>

                {/* Heading */}
                <h3 className="fw-bold text-dark mt-3">
                  {is404 ? "Oops! Page Not Found" : "Something Went Wrong"}
                </h3>

                {/* Description */}
                <p
                  className="text-secondary mt-2 mb-3 mx-auto"
                  style={{ maxWidth: "400px", fontSize: "14px" }}
                >
                  {is404
                    ? "The page you are looking for might have been removed, had its name changed, or is temporarily unavailable."
                    : error?.statusText ||
                      error?.message ||
                      "An unexpected error occurred. Please try again later."}
                </p>

                {/* Error Badge */}
                <div className="mb-3">
                  <span className="badge bg-danger-subtle text-danger rounded-pill px-3 py-2">
                    ERROR {status}
                  </span>
                </div>

                {/* Buttons */}
                <div className="d-flex justify-content-center gap-2 flex-wrap">
                  <Button
                    as={Link}
                    to="/"
                    variant="primary"
                    className="rounded-pill px-4"
                  >
                    ⌂ Back To Home
                  </Button>

                  <Button
                    variant="outline-secondary"
                    className="rounded-pill px-4"
                    onClick={() => window.history.back()}
                  >
                    ← Go Back
                  </Button>
                </div>

                <hr className="my-4 opacity-25" />

                {/* Footer */}
                <p className="text-muted small mb-0">
                  © 2026 Your Website. All Rights Reserved.
                </p>
              </Card.Body>
            </Card>

            <p className="text-center text-secondary small mt-3">
              Don't worry, let's get you back on track!
            </p>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default ErrorPage;
