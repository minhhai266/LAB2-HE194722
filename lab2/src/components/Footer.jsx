import React from "react";
import { Container, Row, Col } from "react-bootstrap";

function Footer() {
  return (
    <footer
      style={{ backgroundColor: "blue" }}
      className=" border-top py-4 mt-5"
    >
      <Container>
        <Row className="text-start">
          <Col md={6} className="mb-3 mb-md-0">
            <h5>CINEMA TICKET</h5>
            <p className="mb-1">Student Name: Your Name</p>
            <p className="mb-1">StudentID: Your Student ID</p>
            <p className="mb-0">Class Name: Your Class</p>
          </Col>
          <Col md={6}>
            <h5>Contact Information</h5>
            <p className="mb-1">Email Address: your.email@example.com</p>
            <p className="mb-0">
              &copy; {new Date().getFullYear()} CINEMA TICKET. All rights
              reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
