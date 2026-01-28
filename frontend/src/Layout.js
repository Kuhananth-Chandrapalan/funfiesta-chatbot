import React, { useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Button from 'react-bootstrap/Button';
import solution from './assets/solution.png';
import AI from './assets/artificial-intelligence.png';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

export default function Layout() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) navigate(`/search?q=${encodeURIComponent(q)}`);
    else navigate('/');
  };

  return (
    <div className="Homepage">
      <Navbar className="bg-body-tertiary">
        <Container>
          <Navbar.Brand as={Link} to="/">
            <img alt="" src={solution} width="35" height="35" className="d-inline-block align-top rotate-left" />
            <span style={{ color: 'white' }}> FunFiesta</span>
          </Navbar.Brand>
          <Form className="d-flex" onSubmit={handleSearch}>
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Button type="submit" style={{ backgroundColor: 'transparent', border: 'none' }}>Go</Button>
          </Form>
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/" style={{ color: 'white' }}>Home</Nav.Link>
            <Nav.Link as={Link} to="/features" style={{ color: 'white' }}>Features</Nav.Link>
            <Nav.Link as={Link} to="/pricing" style={{ color: 'white' }}>Pricing</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
      <main className="content-body">
        <Outlet />
      </main>
      <footer className="footer">
        <ul className="leftUl">
          <img src={AI} alt="AI brain" style={{ width: '30px', height: '30px' }} />
          <li className="AIimage">AI Integrated</li>
        </ul>
        <ul className="rightUl">
          <li><Link to="/contact" style={{ color: 'inherit', textDecoration: 'none' }}>Contact Us</Link></li>
          <li><Link to="/privacy" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy</Link></li>
          <li><Link to="/terms" style={{ color: 'inherit', textDecoration: 'none' }}>Terms of use</Link></li>
          <li>Trademarks</li>
          <li>About our ads</li>
          <li>&copy; FunFiesta</li>
        </ul>
      </footer>
    </div>
  );
}
