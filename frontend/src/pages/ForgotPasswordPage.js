import { useState } from 'react';
import api from '../api/api';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/forgot-password', { email });
      setMessage(data.message);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to send reset email');
    }
  };

  return (
    <div className="page auth-page">
      <div className="form-card">
        <h1>Forgot Password</h1>
        {message && <div className="success-box">{message}</div>}
        {error && <div className="error-box">{error}</div>}
        <form onSubmit={handleSubmit}>
          <label>Email Address</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} required />
          <button className="button button-primary" type="submit">Send Reset Link</button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
