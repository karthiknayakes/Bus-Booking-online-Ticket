import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const BookingSummaryPage = () => {
  const [booking, setBooking] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const bookingData = JSON.parse(localStorage.getItem('bookingData') || '{}');
    if (!bookingData || !bookingData.busId) {
      setError('No booking data found. Please start again.');
      return;
    }
    setBooking(bookingData);
  }, []);

  const handlePayment = () => {
    navigate('/payment');
  };

  if (error) return <div className="page"><div className="error-box">{error}</div></div>;

  return (
    <div className="page booking-summary-page">
      <div className="page-header">
        <h1>Booking Summary</h1>
        <p>Review your route, passenger details, and total fare.</p>
      </div>
      {booking && (
        <div className="summary-grid">
          <div className="summary-card">
            <h3>Route Details</h3>
            <p><strong>From:</strong> {booking.fromCity || 'Selected route'}</p>
            <p><strong>To:</strong> {booking.toCity || 'Selected route'}</p>
            <p><strong>Date:</strong> {booking.journeyDate}</p>
          </div>
          <div className="summary-card">
            <h3>Bus Details</h3>
            <p><strong>Fare per seat:</strong> ₹{booking.totalFare / booking.seats.length}</p>
            <p><strong>Seats:</strong> {booking.seats.join(', ')}</p>
            <p><strong>Total:</strong> ₹{booking.totalFare}</p>
          </div>
          <div className="summary-card">
            <h3>Passenger</h3>
            <p>{booking.passenger.fullName}</p>
            <p>{booking.passenger.age} years</p>
            <p>{booking.passenger.gender}</p>
            <p>{booking.passenger.mobile}</p>
            <p>{booking.passenger.email}</p>
          </div>
        </div>
      )}
      <div className="action-bar">
        <button className="button button-primary" onClick={handlePayment}>Proceed to Payment</button>
      </div>
    </div>
  );
};

export default BookingSummaryPage;
