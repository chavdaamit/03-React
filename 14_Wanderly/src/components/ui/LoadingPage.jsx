import { Container, Card, Spinner } from "react-bootstrap";

const Loading = () => {
  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center py-3"
      style={{
        background: "linear-gradient(135deg, #e0e7ff, #f8fafc, #ede9fe)",
      }}
    >
      <Container>
        <div className="d-flex justify-content-center">
          <Card
            className="border-0 shadow-lg rounded-4 text-center p-3 p-md-4"
            style={{
              background: "rgba(255,255,255,0.95)",
              width: "100%",
              maxWidth: "450px",
            }}
          >
            <Card.Body className="p-2">
              {/* Loading Spinner */}
              <div className="mb-3">
                <Spinner
                  animation="border"
                  variant="primary"
                  style={{
                    width: "55px",
                    height: "55px",
                    borderWidth: "5px",
                  }}
                />
              </div>

              {/* Heading */}
              <h3 className="fw-bold text-dark mb-2">Loading...</h3>

              {/* Description */}
              <p className="text-secondary mb-3" style={{ fontSize: "14px" }}>
                Please wait while we load your data.
              </p>

              {/* Loading Badge */}
              <span className="badge bg-primary-subtle text-primary rounded-pill px-3 py-2">
                PLEASE WAIT
              </span>

              <hr className="my-4 opacity-25" />

              {/* Footer */}
              <p className="text-muted small mb-0">
                Thank you for your patience!
              </p>
            </Card.Body>
          </Card>
        </div>
      </Container>
    </div>
  );
};

export default Loading;
