import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [journeyDate, setJourneyDate] = useState('');
  const [passengers, setPassengers] = useState(1);
  const navigate = useNavigate();

  const handleSearch = (event) => {
    event.preventDefault();
    navigate(`/buses?fromCity=${fromCity}&toCity=${toCity}&journeyDate=${journeyDate}&passengers=${passengers}`);
  };

  return (
    <div className="page home-page">
      <section className="hero">
        <div className="hero-copy">
          <h1>Book Bus Tickets Online</h1>
          <p>Search routes, select seats and pay with confidence.</p>
        </div>
        <form className="search-form" onSubmit={handleSearch}>
          <div className="form-group">
            <label>From City</label>
            <input value={fromCity} onChange={(e) => setFromCity(e.target.value)} placeholder="Enter source city" required />
          </div>
          <div className="form-group">
            <label>To City</label>
            <input value={toCity} onChange={(e) => setToCity(e.target.value)} placeholder="Enter destination city" required />
          </div>
          <div className="form-group">
            <label>Journey Date</label>
            <input type="date" value={journeyDate} onChange={(e) => setJourneyDate(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Passengers</label>
            <input type="number" min="1" value={passengers} onChange={(e) => setPassengers(e.target.value)} required />
          </div>
          <button className="button button-primary" type="submit">Search Buses</button>
        </form>
      </section>
      <section className="feature-grid">
        <div className="feature-card">
          <h3>Wide Route Coverage</h3>
          <p>Find buses for all major cities and towns with flexible timing.</p>
        </div>
        <div className="feature-card">
          <h3>Secure Payments</h3>
          <p>Choose from UPI, cards, net banking, and wallet options.</p>
        </div>
        <div className="feature-card">
          <h3>Easy Seat Selection</h3>
          <p>Choose seats visually and confirm bookings instantly.</p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
