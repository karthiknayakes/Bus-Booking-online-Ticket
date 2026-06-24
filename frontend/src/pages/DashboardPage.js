import { useEffect, useState } from 'react';
import api from '../api/api';

const DashboardPage = () => {
  const [bookings, setBookings] = useState([]);
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const profileRes = await api.get('/auth/profile');
        const bookingRes = await api.get('/bookings/history');
        setProfile(profileRes.data);
        setBookings(bookingRes.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load dashboard');
      }
    };
    fetchData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <div className="page dashboard-page">
      <div className="page-header">
        <h1>My Dashboard</h1>
        <button className="button button-secondary" onClick={handleLogout}>Logout</button>
      </div>
      {error && <div className="error-box">{error}</div>}
      {profile && (
        <div className="profile-card">
          <h2>Welcome, {profile.name}</h2>
          <p>Email: {profile.email}</p>
          <p>Mobile: {profile.mobile}</p>
        </div>
      )}
      <section className="booking-history">
        <h2>Booking History</h2>
        {bookings.length === 0 ? (
          <div className="info-box">No previous bookings found.</div>
        ) : (
          bookings.map((booking) => (
            <div key={booking._id} className="booking-card">
              <p><strong>Bus:</strong> {booking.bus.name}</p>
              <p><strong>Route:</strong> {booking.route.fromCity} to {booking.route.toCity}</p>
              <p><strong>Date:</strong> {new Date(booking.journeyDate).toLocaleDateString()}</p>
              <p><strong>Seats:</strong> {booking.seats.join(', ')}</p>
              <p><strong>Status:</strong> {booking.bookingStatus}</p>
            </div>
          ))
        )}
      </section>
    </div>
  );
};

export default DashboardPage;
