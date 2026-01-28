import React from 'react';
import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import chatbot from '../assets/chatbot.png';
import gift from '../assets/gift.png';
import winner from '../assets/winner.png';
import cheers from '../assets/cheers.png';

export default function Features() {
  const features = [
    { title: 'Awards & Recognition', desc: 'Best online entertainment website of 2023. Trusted by millions.', img: winner },
    { title: 'Exclusive Discounts', desc: 'Seasonal offers and member-only deals on streaming, games, and devices.', img: gift },
    { title: 'Community', desc: 'Millions of happy subscribers. Join events, watch parties, and recommendations.', img: cheers },
    { title: 'AI Chatbot', desc: 'Get instant suggestions for music, movies, books, and more. Ask HappyBot anything.', img: chatbot },
  ];
  return (
    <Container className="py-5">
      <h1 className="mb-4">Features</h1>
      <p className="lead mb-5">Discover what makes FunFiesta your go-to destination for entertainment.</p>
      <Row xs={1} md={2} className="g-4">
        {features.map((f, i) => (
          <Col key={i}>
            <Card>
              <Card.Body className="d-flex align-items-center">
                <img src={f.img} alt={f.title} width="60" height="60" className="me-3" />
                <div>
                  <Card.Title>{f.title}</Card.Title>
                  <Card.Text className="mb-0">{f.desc}</Card.Text>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
