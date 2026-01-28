import React from 'react';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';

export default function Contact() {
  return (
    <Container className="py-5">
      <h1 className="mb-4">Contact Us</h1>
      <p className="lead mb-4">Reach out for support, partnership, or feedback.</p>
      <div className="row">
        <div className="col-md-6 mb-4">
          <p><strong>Email:</strong> <a href="mailto:support@funfiesta.com">support@funfiesta.com</a></p>
          <p><strong>Partnerships:</strong> <a href="mailto:partners@funfiesta.com">partners@funfiesta.com</a></p>
          <p><strong>Press:</strong> <a href="mailto:press@funfiesta.com">press@funfiesta.com</a></p>
        </div>
        <div className="col-md-6">
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control type="text" placeholder="Your name" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" placeholder="you@example.com" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Message</Form.Label>
              <Form.Control as="textarea" rows={3} placeholder="Your message" />
            </Form.Group>
            <Button variant="primary" type="submit">Send</Button>
          </Form>
        </div>
      </div>
    </Container>
  );
}
