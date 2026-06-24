import { Link } from 'react-router-dom';

const Header = () => {
  const token = localStorage.getItem('token');
  return (
    <header className="site-header">
      <div className="brand">
        <Link to="/">BusBook</Link>
      </div>
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/buses">Buses</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/admin">Admin</Link>
        {!token ? <Link to="/login">Login</Link> : <Link to="/dashboard">Profile</Link>}
      </nav>
    </header>
  );
};

export default Header;
