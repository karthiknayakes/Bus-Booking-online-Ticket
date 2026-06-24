import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PassengerDetailsPage = () => {
  const [passenger, setPassenger] = useState({ fullName: '', age: '', gender: '', mobile: '', email: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (field) => (e) => {
    setPassenger({ ...passenger, [field]: e.target.value });
  };

  const validate = () => {
    if (!passenger.fullName || !passenger.age || !passenger.gender || !passenger.mobile || !passenger.email) {
      return 'All fields are required';
    }
    if (!/^[6-9]\d{9}$/.test(passenger.mobile)) {
      return 'Enter a valid 10-digit mobile number';
    }
    if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(passenger.email)) {
      return 'Enter a valid email address';
    }
    return '';
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const message = validate();
    if (message) {
      setError(message);
      return;
    }
    const bookingData = JSON.parse(localStorage.getItem('bookingData') || '{}');
    bookingData.passenger = passenger;
    localStorage.setItem('bookingData', JSON.stringify(bookingData));
    navigate('/summary');
  };

  return (
    <div className="page passenger-details-page">
      <div className="page-header">
        <h1>Passenger Details</h1>
        <p>Fill in the traveler information for the ticket.</p>
      </div>
      {error && <div className="error-box">{error}</div>}
      <form className="form-card" onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input value={passenger.fullName} onChange={handleChange('fullName')} required />
        <label>Age</label>
        <input type="number" value={passenger.age} onChange={handleChange('age')} required min="1" />
        <label>Gender</label>
        <select value={passenger.gender} onChange={handleChange('gender')} required>
          <option value="">Select gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        <label>Mobile Number</label>
        <input value={passenger.mobile} onChange={handleChange('mobile')} required placeholder="10-digit mobile" />
        <label>Email Address</label>
        <input type="email" value={passenger.email} onChange={handleChange('email')} required />
        <button className="button button-primary" type="submit">Review Booking</button>
      </form>
    </div>
  );
};

export default PassengerDetailsPage;
