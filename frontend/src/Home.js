import React, { useState } from 'react';
import './App.css';
import bannerExplore from './assets/banner1.jpg';
import bannerServices from './assets/banner3.jpg';
import bannerPartners from './assets/banner5.jpg';
import chatBot from './assets/chatBotReady.png';
import chatbot from './assets/chatbot.png';
import cheers from './assets/cheers.png';
import gift from './assets/gift.png';
import winner from './assets/winner.png';
import homeControl from './assets/home-control.png';
import ecommerce from './assets/ecommerce.png';
import store from './assets/store.png';
import deliveryTruck from './assets/delivery-truck (1).png';
import hours24 from './assets/24-hours.png';
import person from './assets/person.png';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Carousel from 'react-bootstrap/Carousel';
import Col from 'react-bootstrap/Col';
import Modal from 'react-bootstrap/Modal';
import Pagination from 'react-bootstrap/Pagination';
import Row from 'react-bootstrap/Row';
import 'bootstrap/dist/css/bootstrap.min.css';

const PER_PAGE = 8;
const PRODUCTS = [
  { id: 1, title: 'Streaming Starter', shortDesc: 'Everything you need to start streaming at home.', longDesc: 'Streaming devices, subscriptions support, and setup guides for your living room.', img: homeControl },
  { id: 2, title: 'Gaming Bundle', shortDesc: 'Console, headset, and popular titles included.', longDesc: 'Next-gen console with two games and a premium headset. Limited stock.', img: ecommerce },
  { id: 3, title: 'VR Experience', shortDesc: 'Immersive VR headset with curated experiences.', longDesc: 'Standalone VR headset with games, fitness, and social apps.', img: store },
  { id: 4, title: 'Smart TV Pro', shortDesc: '4K Smart TV with built-in streaming apps.', longDesc: '55" 4K Smart TV with voice remote and all major apps pre-installed.', img: store },
  { id: 5, title: 'Sound Bar Plus', shortDesc: 'Premium sound bar for movies and music.', longDesc: 'Dolby Atmos sound bar with wireless sub. Perfect for movie nights.', img: store },
  { id: 6, title: 'eReader Pack', shortDesc: 'eReader and a selection of bestsellers.', longDesc: 'E-ink eReader with 6-month subscription to our book catalog.', img: ecommerce },
  { id: 7, title: 'Movie Night Kit', shortDesc: 'Projector, screen, and popcorn bundle.', longDesc: 'Portable projector, 100" screen, and a year of snack credits.', img: deliveryTruck },
  { id: 8, title: 'Music Unlimited', shortDesc: 'Premium music streaming for a year.', longDesc: '12 months of ad-free music across all devices.', img: ecommerce },
  { id: 9, title: 'Kids Corner', shortDesc: 'Family-friendly devices and content.', longDesc: 'Tablet with parental controls and curated kids shows and games.', img: person },
  { id: 10, title: 'Home Theater Set', shortDesc: 'Speakers, receiver, and wiring kit.', longDesc: '5.1 surround system with AV receiver and installation guide.', img: homeControl },
  { id: 11, title: 'Sport & Fitness', shortDesc: 'Fitness trackers and workout streaming.', longDesc: 'Smartwatch and 6-month access to live fitness classes.', img: hours24 },
  { id: 12, title: 'Podcast Pro', shortDesc: 'Premium podcast app and headphones.', longDesc: 'Noise-canceling headphones and ad-free podcast subscription.', img: person },
  { id: 13, title: 'Retro Games', shortDesc: 'Classic console and game library.', longDesc: 'Mini retro console with 20 pre-loaded classics.', img: store },
  { id: 14, title: 'Camera Kit', shortDesc: 'Action cam and accessories.', longDesc: '4K action camera with mounts, case, and editing software trial.', img: ecommerce },
  { id: 15, title: 'Streaming Stick', shortDesc: 'Compact streamer for any TV.', longDesc: 'HDMI streaming stick with voice remote. Plug and play.', img: homeControl },
  { id: 16, title: 'Audiobook Club', shortDesc: 'Monthly credits for audiobooks.', longDesc: '1 credit per month plus member discounts on extra titles.', img: ecommerce },
  { id: 17, title: 'Gaming Chair', shortDesc: 'Ergonomic chair for long sessions.', longDesc: 'Racing-style chair with lumbar support and adjustable armrests.', img: ecommerce },
  { id: 18, title: 'Smart Speaker', shortDesc: 'Voice assistant and music in one.', longDesc: 'Smart speaker with streaming, smart home control, and calls.', img: homeControl },
  { id: 19, title: 'Documentary Pass', shortDesc: 'Unlimited documentaries streaming.', longDesc: 'Annual access to our documentary and learning catalog.', img: ecommerce },
  { id: 20, title: 'Party Pack', shortDesc: 'Lights, speaker, and karaoke mic.', longDesc: 'Portable speaker, LED strip, and wireless karaoke microphone.', img: cheers },
];

const cardDetails = [
  { variant: 'Light', header: winner, title: 'Winners', description: 'We are happy to have the best online website award of 2023.' },
  { variant: 'Light', header: gift, title: 'Discounts', description: 'You can now purchase your loved items with seasonal offers.' },
  { variant: 'Light', header: cheers, title: 'Subscribes', description: 'We are proud to have millions of happy customer base.' },
  { variant: 'Light', header: chatbot, title: 'Chat Bot', description: 'Now you can ask any question from the happy chat bot.' },
];

export default function Home() {
  const [showInputDialog, setShowInputDialog] = useState(false);
  const [userMessage, setUserMessage] = useState('');
  const [botResponses, setBotResponses] = useState([]);
  const [botTyping, setBotTyping] = useState(false);
  const [page, setPage] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const totalPages = Math.ceil(PRODUCTS.length / PER_PAGE);
  const start = (page - 1) * PER_PAGE;
  const productsOnPage = PRODUCTS.slice(start, start + PER_PAGE);

  const sendUserMessage = async () => {
    if (!userMessage.trim()) return;
    setBotTyping(true);
    try {
      const response = await fetch('/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage }),
      });
      if (!response.ok) throw new Error('Network response was not ok.');
      const data = await response.json();
      setBotResponses((prev) => [
        ...prev,
        { message: userMessage, type: 'user' },
        { message: data.response, type: 'bot' },
      ]);
      setUserMessage('');
    } catch (error) {
      console.error('Error sending message to chatbot:', error);
      setBotResponses((prev) => [
        ...prev,
        { message: userMessage, type: 'user' },
        { message: 'Could not reach the bot. Make sure the backend is running on port 5000.', type: 'bot' },
      ]);
    } finally {
      setBotTyping(false);
      setTimeout(() => {
        const el = document.getElementById('chat-history-inner');
        if (el) el.scrollTop = el.scrollHeight;
      }, 50);
    }
  };

  return (
    <>
      <div className="banner">
        <Carousel>
          <Carousel.Item interval={5000}>
            <img className="d-block w-100" src={bannerExplore} alt="Explore entertainment" style={{ objectFit: 'cover', width: '100%', height: '350px' }} />
            <Carousel.Caption>
              <h3 style={{ color: 'silver', fontWeight: 'bold' }}>Explore Your Entertainment</h3>
              <p style={{ color: 'lightgray' }}>Games | Streaming Devices | VR Headsets | Speakers | Smart TVs | Consoles | Home Theater Systems | Projectors | Tablets | eBooks</p>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item interval={5000}>
            <img className="d-block w-100" src={bannerServices} alt="Entertainment services" style={{ objectFit: 'cover', width: '100%', height: '350px' }} />
            <Carousel.Caption>
              <h3 style={{ color: 'lightblue', fontWeight: 'bold' }}>Our Entertainment Services</h3>
              <p style={{ color: 'lavender' }}>Streaming Setup | Event Planning | Game Installations | Tech Support</p>
            </Carousel.Caption>
          </Carousel.Item>
          <Carousel.Item interval={5000}>
            <img className="d-block w-100" src={bannerPartners} alt="Partners and brands" style={{ objectFit: 'cover', width: '100%', height: '350px' }} />
            <Carousel.Caption>
              <h3 style={{ color: 'darkred', fontWeight: 'bold' }}>Our Entertainment Partners</h3>
              <p style={{ color: 'darkslategray' }}>Netflix | PlayStation | Xbox | Disney+ | Bose | Sonos | GoPro | Oculus</p>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>
      </div>

      <div className="aboutus">
        <div className="row">
          {cardDetails.map((card, index) => (
            <div key={index} className="col-md-3">
              <Card bg={card.variant.toLowerCase()} text="dark" style={{ width: '18rem' }} className="mb-3">
                <Card.Header><img src={card.header} alt="" width="50" height="50" /></Card.Header>
                <Card.Body>
                  <Card.Title>{card.title}</Card.Title>
                  <Card.Text>{card.description}</Card.Text>
                </Card.Body>
              </Card>
            </div>
          ))}
        </div>
      </div>

      <div className="product_board" style={{ width: '1200px', margin: '20px auto', display: 'block' }}>
        <Row xs={1} md={4} className="g-4">
          {productsOnPage.map((p) => (
            <Col key={p.id}>
              <Card style={{ width: '18rem', marginBottom: '5%' }}>
                <Card.Img variant="top" src={p.img} alt={p.title} style={{ objectFit: 'cover', height: 140 }} />
                <Card.Body>
                  <Card.Title>{p.title}</Card.Title>
                  <Card.Text>{p.shortDesc}</Card.Text>
                  <Button variant="primary" onClick={() => setSelectedProduct(p)}>Click to preview</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      <Modal show={!!selectedProduct} onHide={() => setSelectedProduct(null)} centered>
        <Modal.Header closeButton>
          <Modal.Title>{selectedProduct?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>{selectedProduct?.longDesc}</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setSelectedProduct(null)}>Close</Button>
          <Button variant="primary">Add to cart</Button>
        </Modal.Footer>
      </Modal>

      <div className="chatBot">
        <img src={chatBot} alt="AI Chatbot" width="60" height="60" onClick={() => setShowInputDialog(true)} className="chatBotImage" />
        <p style={{ color: 'grey', padding: '1%', borderRadius: '10%', textAlign: 'left' }}>HappyBot</p>
        {showInputDialog && (
          <div className="inputDialogBackground">
            <p style={{ color: 'grey' }}>Hi! I'm happy to hear your thoughts.</p>
            <div className="inputDialog">
              <div className="chat-history">
                <div className="chat-history-inner" id="chat-history-inner">
                  {botResponses.map((r, i) => (
                    <div key={i} className={`message ${r.type === 'user' ? 'user-message' : 'bot-message'}`}>
                      <div className="message-content">{r.message}</div>
                    </div>
                  ))}
                  {botTyping && <div className="message bot">Bot is typing...</div>}
                </div>
              </div>
              <input
                type="text"
                value={userMessage}
                onChange={(e) => setUserMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendUserMessage()}
                placeholder="Type your message..."
                style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '5px', width: '99%', fontSize: '16px', margin: '1%' }}
              />
              <div className="button-container">
                <Button variant="primary" onClick={sendUserMessage}>Send</Button>
                <Button variant="danger" onClick={() => setShowInputDialog(false)}>Back</Button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="pagination" style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem', marginBottom: '1rem' }}>
        <Pagination>
          <Pagination.First onClick={() => setPage(1)} disabled={page <= 1} />
          <Pagination.Prev onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page <= 1} />
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <Pagination.Item key={n} active={n === page} onClick={() => setPage(n)}>
              {n}
            </Pagination.Item>
          ))}
          <Pagination.Next onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page >= totalPages} />
          <Pagination.Last onClick={() => setPage(totalPages)} disabled={page >= totalPages} />
        </Pagination>
      </div>
    </>
  );
}
