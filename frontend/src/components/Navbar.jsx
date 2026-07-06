import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">Appointment Booking</div>
      <div className="navbar-links">
        <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Doctor Availability
        </NavLink>
        <NavLink to="/book" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Book Appointment
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
