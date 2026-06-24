import { useEffect, useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import api from '../api/api';
import LoadingSpinner from '../components/LoadingSpinner';

const SeatSelectionPage = () => {
  const { busId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const query = new URLSearchParams(location.search);
  const journeyDate = query.get('journeyDate');
  const passengers = Number(query.get('passengers')) || 1;

  const [bus, setBus] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBus = async () => {
      try {
        setLoading(true);
        const { data } = await api.get(`/buses/${busId}`);
        if (!data.seatLayout || data.seatLayout.length === 0) {
          data.seatLayout = Array.from({ length: 40 }, (_, idx) => ({
            number: `${idx + 1}`,
            status: idx % 7 === 0 ? 'booked' : 'available'
          }));
        }
        setBus(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to fetch bus details');
      } finally {
        setLoading(false);
      }
    };
    fetchBus();
  }, [busId]);

  const toggleSeat = (seat) => {
    if (seat.status === 'booked') return;
    if (selectedSeats.includes(seat.number)) {
      setSelectedSeats(selectedSeats.filter((num) => num !== seat.number));
    } else {
      if (selectedSeats.length < passengers) {
        setSelectedSeats([...selectedSeats, seat.number]);
      }
    }
  };

  const handleContinue = () => {
    if (selectedSeats.length === passengers) {
      const bookingData = {
        busId,
        routeId: bus.route._id,
        fromCity: bus.route.fromCity,
        toCity: bus.route.toCity,
        seats: selectedSeats,
        journeyDate,
        totalFare: selectedSeats.length * bus.fare,
        passengerCount: passengers
      };
      localStorage.setItem('bookingData', JSON.stringify(bookingData));
      navigate('/passenger-details');
    } else {
      setError(`Please select ${passengers} seats.`);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="page seat-selection-page">
      <div className="page-header">
        <h1>Select Your Seats</h1>
        <p>{bus?.route?.fromCity} to {bus?.route?.toCity} | {journeyDate}</p>
      </div>
      {error && <div className="error-box">{error}</div>}
      {bus && (
        <div className="seat-layout-section">
          <div className="seat-layout">
            {bus.seatLayout.map((seat) => {
              const isSelected = selectedSeats.includes(seat.number);
              const className = seat.status === 'booked'
                ? 'seat seat-booked'
                : isSelected
                ? 'seat seat-selected'
                : 'seat seat-available';
              return (
                <div key={seat.number} className={className} onClick={() => toggleSeat(seat)}>
                  {seat.number}
                </div>
              );
            })}
          </div>
          <div className="seat-summary-panel">
            <div className="summary-card">
              <h3>Selected Seats</h3>
              <p>{selectedSeats.length ? selectedSeats.join(', ') : 'No seat selected'}</p>
              <h3>Total Amount</h3>
              <p>₹{selectedSeats.length * bus.fare}</p>
              <button className="button button-primary" onClick={handleContinue}>Continue</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SeatSelectionPage;
