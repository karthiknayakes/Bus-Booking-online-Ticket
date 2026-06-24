import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../api/api';
import LoadingSpinner from '../components/LoadingSpinner';

const BusListingPage = () => {
  const [buses, setBuses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const query = new URLSearchParams(location.search);
  const fromCity = query.get('fromCity') || '';
  const toCity = query.get('toCity') || '';
  const journeyDate = query.get('journeyDate') || '';
  const passengers = query.get('passengers') || 1;

  useEffect(() => {
    const fetchBuses = async () => {
      try {
        setLoading(true);
        setError('');
        const { data } = await api.get(`/buses?fromCity=${fromCity}&toCity=${toCity}&journeyDate=${journeyDate}&passengers=${passengers}`);
        setBuses(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to fetch buses');
      } finally {
        setLoading(false);
      }
    };
    fetchBuses();
  }, [fromCity, toCity, journeyDate, passengers]);

  return (
    <div className="page bus-listing-page">
      <div className="page-header">
        <h1>Available Buses</h1>
        <p>{fromCity} to {toCity} on {journeyDate}</p>
      </div>
      {loading ? <LoadingSpinner /> : error ? <div className="error-box">{error}</div> : (
        <div className="bus-list">
          {buses.map((bus) => (
            <div key={bus._id} className="bus-card">
              <div className="bus-info">
                <div>
                  <h2>{bus.name}</h2>
                  <p>{bus.operator}</p>
                </div>
                <span className="tag">{bus.type}</span>
              </div>
              <div className="bus-meta">
                <div>
                  <strong>{bus.departureTime}</strong>
                  <p>Departure</p>
                </div>
                <div>
                  <strong>{bus.arrivalTime}</strong>
                  <p>Arrival</p>
                </div>
                <div>
                  <strong>{bus.duration}</strong>
                  <p>Duration</p>
                </div>
                <div>
                  <strong>{bus.availableSeats}</strong>
                  <p>Seats</p>
                </div>
                <div>
                  <strong>₹{bus.fare}</strong>
                  <p>Fare</p>
                </div>
              </div>
              <div className="bus-actions">
                <button className="button button-secondary" onClick={() => navigate(`/seats/${bus._id}?journeyDate=${journeyDate}&passengers=${passengers}`)}>
                  View Seats
                </button>
              </div>
            </div>
          ))}
          {buses.length === 0 && <div className="info-box">No buses found for the selected route.</div>}
        </div>
      )}
    </div>
  );
};

export default BusListingPage;
