import React from 'react';
import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import store from '../assets/store.png';
import ecommerce from '../assets/ecommerce.png';
import person from '../assets/person.png';

export default function Pricing() {
  const plans = [
    { name: 'Free', price: '$0', period: 'forever', features: ['Browse catalog', 'Basic chatbot', 'Community access'], cta: 'Get started', img: store, alt: 'Browse and explore' },
    { name: 'Pro', price: '$9.99', period: '/month', features: ['Everything in Free', 'Personalized picks', 'Early access to deals', 'Priority support'], cta: 'Choose Pro', img: ecommerce, alt: 'Pro features' },
    { name: 'Family', price: '$19.99', period: '/month', features: ['Up to 5 profiles', 'Shared watchlists', 'Kids mode', 'All Pro features'], cta: 'Choose Family', img: person, alt: 'Family plan' },
  ];
  return (
    <Container className="py-5">
      <h1 className="mb-4">Pricing</h1>
      <p className="lead mb-5">Pick the plan that fits you. Cancel anytime.</p>
      <Row xs={1} md={3} className="g-4">
        {plans.map((p, i) => (
          <Col key={i}>
            <Card className="h-100">
              <Card.Header className="text-center d-flex align-items-center justify-content-center gap-2">
                <img src={p.img} alt={p.alt} width="32" height="32" />
                <strong>{p.name}</strong>
              </Card.Header>
              <Card.Body>
                <div className="text-center mb-3">
                  <span className="display-6">{p.price}</span>
                  <span className="text-muted">{p.period}</span>
                </div>
                <ul className="list-unstyled">
                  {p.features.map((f, j) => (
                    <li key={j} className="mb-2">✓ {f}</li>
                  ))}
                </ul>
                <Button variant={i === 1 ? 'primary' : 'outline-primary'} className="w-100">{p.cta}</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
