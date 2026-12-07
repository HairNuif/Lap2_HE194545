import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <Container>
        <Row>
          <Col md={4} className="mb-3">
            <h5 className="text-warning">HaiPT CINEMA</h5>
            
          </Col>
          <Col md={4} className="mb-3">
            <h6>Quick Links</h6>
            <ul className="list-unstyled small">
              <li><a href="#movies" className="text-decoration-none text-secondary">Movies</a></li>
              <li><a href="#now-showing" className="text-decoration-none text-secondary">Now Showing</a></li>
              <li><a href="#coming-soon" className="text-decoration-none text-secondary">Coming Soon</a></li>
            </ul>
          </Col>
          <Col md={4} className="mb-3">
            <h6>Contact Us</h6>
            
          </Col>
        </Row>
        <hr className="border-secondary" />
        <p className="text-center small text-secondary mb-0">
           HaiPT Cinema. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}

export default Footer;