import { useState } from 'react';
import './ConfirmModal.css';

const ConfirmModal = ({ slot, doctorId, dateLabel, onConfirm, onCancel, isSubmitting }) => {
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [error, setError] = useState('');

  const handleConfirmClick = () => {
    if (!patientName.trim() || !patientPhone.trim()) {
      setError('Please fill in both name and phone number to confirm.');
      return;
    }
    setError('');
    onConfirm({ patientName, patientPhone });
  };

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <h3>Confirm Your Appointment</h3>
        <div className="modal-details">
          <p>
            <strong>Doctor ID:</strong> {doctorId}
          </p>
          <p>
            <strong>Date:</strong> {dateLabel}
          </p>
          <p>
            <strong>Time Slot:</strong> {slot.start} - {slot.end}
          </p>
        </div>

        <div className="form-group">
          <label htmlFor="patientName">Your Name</label>
          <input
            type="text"
            id="patientName"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            placeholder="Enter your full name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="patientPhone">Phone Number</label>
          <input
            type="tel"
            id="patientPhone"
            value={patientPhone}
            onChange={(e) => setPatientPhone(e.target.value)}
            placeholder="Enter your phone number"
          />
        </div>

        {error && <span className="error-text">{error}</span>}

        <div className="modal-actions">
          <button className="btn-secondary" onClick={onCancel} disabled={isSubmitting}>
            Cancel
          </button>
          <button className="btn-primary" onClick={handleConfirmClick} disabled={isSubmitting}>
            {isSubmitting ? 'Booking...' : 'Confirm Booking'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
