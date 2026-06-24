import { useEffect, useState } from 'react';
import api from '../api/api';

const AdminPage = () => {
  const [buses, setBuses] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [form, setForm] = useState({ name: '', type: 'AC', routeId: '', departureTime: '', arrivalTime: '', duration: '', availableSeats: 40, fare: 500, operator: '' });
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const routeRes = await api.get('/routes');
        const busRes = await api.get('/buses');
        setRoutes(routeRes.data);
        setBuses(busRes.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load admin data');
      }
    };
    fetchAdminData();
  }, []);

  const handleChange = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
  };

  const handleAddBus = async (e) => {
    e.preventDefault();
    try {
      await api.post('/buses', form);
      setMessage('Bus added successfully');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to add bus');
    }
  };

  return (
    <div className="page admin-page">
      <div className="page-header">
        <h1>Admin Panel</h1>
      </div>
      {error && <div className="error-box">{error}</div>}
      {message && <div className="success-box">{message}</div>}
      <div className="admin-grid">
        <div className="admin-card">
          <h2>Add Bus</h2>
          <form onSubmit={handleAddBus}>
            <label>Bus Name</label>
            <input value={form.name} onChange={handleChange('name')} required />
            <label>Type</label>
            <select value={form.type} onChange={handleChange('type')}>
              <option>AC</option>
              <option>Non-AC</option>
              <option>Sleeper</option>
              <option>Seater</option>
            </select>
            <label>Route</label>
            <select value={form.routeId} onChange={handleChange('routeId')} required>
              <option value="">Select Route</option>
              {routes.map((route) => <option key={route._id} value={route._id}>{route.fromCity} to {route.toCity}</option>)}
            </select>
            <label>Departure Time</label>
            <input value={form.departureTime} onChange={handleChange('departureTime')} required />
            <label>Arrival Time</label>
            <input value={form.arrivalTime} onChange={handleChange('arrivalTime')} required />
            <label>Duration</label>
            <input value={form.duration} onChange={handleChange('duration')} required />
            <label>Seats</label>
            <input type="number" value={form.availableSeats} onChange={handleChange('availableSeats')} required />
            <label>Fare</label>
            <input type="number" value={form.fare} onChange={handleChange('fare')} required />
            <label>Operator</label>
            <input value={form.operator} onChange={handleChange('operator')} required />
            <button className="button button-primary" type="submit">Save Bus</button>
          </form>
        </div>
        <div className="admin-card">
          <h2>Buses</h2>
          {buses.length === 0 ? <div className="info-box">No buses available yet.</div> : buses.map((bus) => (
            <div key={bus._id} className="entity-card">
              <p>{bus.name}</p>
              <span>{bus.type}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
