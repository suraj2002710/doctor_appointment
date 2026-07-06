import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import DoctorAvailabilityForm from './components/DoctorAvailabilityForm';
import AppointmentBooking from './components/AppointmentBooking';

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-content">
        <Routes>
          <Route path="/" element={<DoctorAvailabilityForm />} />
          <Route path="/book" element={<AppointmentBooking />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
