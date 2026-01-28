import React from 'react';
import { useSearchParams } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import homeControl from '../assets/home-control.png';
import ecommerce from '../assets/ecommerce.png';
import store from '../assets/store.png';
import deliveryTruck from '../assets/delivery-truck (1).png';
import person from '../assets/person.png';

// Sample catalog with topic-relevant images
const SAMPLE_PRODUCTS = [
  { id: 1, title: 'Streaming Starter', category: 'Streaming', desc: 'Everything you need to start streaming at home.', img: homeControl },
  { id: 2, title: 'Gaming Bundle', category: 'Games', desc: 'Console, headset, and popular titles included.', img: ecommerce },
  { id: 3, title: 'VR Experience', category: 'VR', desc: 'Immersive VR headset with curated experiences.', img: store },
  { id: 4, title: 'Smart TV Pro', category: 'TV', desc: '4K Smart TV with built-in streaming apps.', img: store },
  { id: 5, title: 'Sound Bar Plus', category: 'Audio', desc: 'Premium sound bar for movies and music.', img: store },
  { id: 6, title: 'eReader Pack', category: 'Books', desc: 'eReader and a selection of bestsellers.', img: ecommerce },
  { id: 7, title: 'Movie Night Kit', category: 'Streaming', desc: 'Projector, screen, and popcorn bundle.', img: deliveryTruck },
  { id: 8, title: 'Music Unlimited', category: 'Music', desc: 'Premium music streaming for a year.', img: ecommerce },
];

export default function Search() {
  const [searchParams] = useSearchParams();
  const q = (searchParams.get('q') || '').toLowerCase();
  const results = q
    ? SAMPLE_PRODUCTS.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.desc.toLowerCase().includes(q)
      )
    : SAMPLE_PRODUCTS;

  return (
    <Container className="py-5">
      <h1 className="mb-4">{q ? `Results for "${searchParams.get('q')}"` : 'Browse catalog'}</h1>
      <p className="lead mb-4">
        {q ? `${results.length} result(s) found.` : 'Explore our entertainment offerings.'}
      </p>
      <Row xs={1} md={2} lg={4} className="g-4">
        {results.length ? (
          results.map((p) => (
            <Col key={p.id}>
              <Card>
                <Card.Img variant="top" src={p.img} alt={p.title} style={{ height: 140, objectFit: 'cover' }} />
                <Card.Body>
                  <Card.Title>{p.title}</Card.Title>
                  <Card.Text className="small text-muted">{p.category}</Card.Text>
                  <Card.Text>{p.desc}</Card.Text>
                  <Button variant="primary" size="sm">View details</Button>
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : (
          <Col>
            <p>No results. Try another search term.</p>
          </Col>
        )}
      </Row>
    </Container>
  );
}
