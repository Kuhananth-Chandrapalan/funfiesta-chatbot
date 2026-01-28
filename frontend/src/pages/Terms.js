import React from 'react';
import Container from 'react-bootstrap/Container';

export default function Terms() {
  return (
    <Container className="py-5">
      <h1 className="mb-4">Terms of Use</h1>
      <p className="text-muted">Last updated: January 2025</p>
      <section className="mb-4">
        <h5>1. Acceptance</h5>
        <p>By using FunFiesta, you agree to these terms. If you do not agree, do not use the service.</p>
      </section>
      <section className="mb-4">
        <h5>2. Use of Service</h5>
        <p>You may use our site and chatbot for personal, non-commercial purposes. You must not abuse the service, attempt to bypass security, or use it for illegal activity.</p>
      </section>
      <section className="mb-4">
        <h5>3. Content & Recommendations</h5>
        <p>Recommendations from HappyBot and our catalog are for guidance only. We are not responsible for third-party content or services you access through our links.</p>
      </section>
      <section className="mb-4">
        <h5>4. Contact</h5>
        <p>For questions, contact <a href="mailto:legal@funfiesta.com">legal@funfiesta.com</a>.</p>
      </section>
    </Container>
  );
}
