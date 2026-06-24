import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';
import LoadingSpinner from '../components/LoadingSpinner';

const PaymentPage = () => {
  const [booking, setBooking] = useState(null);
  const [method, setMethod] = useState('UPI');
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const bookingData = JSON.parse(localStorage.getItem('bookingData') || '{}');
    if (!bookingData || !bookingData.busId) {
      setError('Booking details are missing.');
      return;
    }
    setBooking(bookingData);
  }, []);

  const handlePayment = async (e) => {
    e.preventDefault();
    if (!booking) return;
    setProcessing(true);
    setError('');
    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      const bookingRes = await api.post('/bookings', {
        busId: booking.busId,
        routeId: booking.routeId,
        seats: booking.seats,
        passenger: booking.passenger,
        journeyDate: booking.journeyDate,
        totalFare: booking.totalFare
      });
      const paymentRes = await api.post('/payments', {
        bookingId: bookingRes.data._id,
        amount: booking.totalFare,
        method
      });
      if (paymentRes.data) {
        localStorage.setItem('paymentReceipt', JSON.stringify(paymentRes.data));
        localStorage.setItem('bookingReceipt', JSON.stringify(bookingRes.data));
        navigate('/success');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Payment failed');
    } finally {
      setProcessing(false);
    }
  };


  return (
    <div className="page payment-page">
      <div className="page-header">
        <h1>Payment</h1>
        <p>Select a payment option to complete the booking.</p>
      </div>
      {error && <div className="error-box">{error}</div>}
      {!booking ? <div className="info-box">Loading booking data...</div> : (
        <div className="form-card payment-form">
          <div className="payment-details">
            <p><strong>Amount to pay:</strong> ₹{booking.totalFare}</p>
            <p><strong>Journey:</strong> {booking.journeyDate}</p>
          </div>
          <label>Payment Method</label>
          <select value={method} onChange={(e) => setMethod(e.target.value)}>
            <option value="UPI">UPI</option>
            <option value="Credit Card">Credit Card</option>
            <option value="Debit Card">Debit Card</option>
            <option value="Net Banking">Net Banking</option>
            <option value="Wallet">Wallet</option>
          </select>
          <button className="button button-primary" disabled={processing} onClick={handlePayment}>
            {processing ? 'Processing...' : 'Pay Now'}
          </button>
          {processing && <LoadingSpinner />}
        </div>
      )}
    </div>
  );
};

export default PaymentPage;
