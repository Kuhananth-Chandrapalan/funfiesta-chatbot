import React from 'react';
import Container from 'react-bootstrap/Container';

export default function Privacy() {
  return (
    <Container className="py-5">
      <h1 className="mb-4">Privacy Policy</h1>
      <p className="text-muted">Last updated: January 2025</p>
      <section className="mb-4">
        <h5>1. Information We Collect</h5>
        <p>We collect information you give us (account, preferences, messages to HappyBot), usage data, and cookies to improve our service and personalize your experience.</p>
      </section>
      <section className="mb-4">
        <h5>2. How We Use It</h5>
        <p>We use your data to run the site, suggest content, improve the chatbot, and send you relevant offers (with your consent). We do not sell your personal information.</p>
      </section>
      <section className="mb-4">
        <h5>3. Your Rights</h5>
        <p>You can access, update, or delete your data from your account settings. You may opt out of marketing emails at any time.</p>
      </section>
      <section className="mb-4">
        <h5>4. Contact</h5>
        <p>Questions? Email <a href="mailto:privacy@funfiesta.com">privacy@funfiesta.com</a>.</p>
      </section>
    </Container>
  );
}
