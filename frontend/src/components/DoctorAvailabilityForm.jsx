import { useState } from 'react';
import { createAvailability } from '../api/api';
import { toISODateString, addDays } from '../utils/dateUtils';
import './DoctorAvailabilityForm.css';

const MIN_DATE = toISODateString(addDays(new Date(), 1));

const INITIAL_FORM_STATE = {
  doctorId: '',
  date: '',
  startTime: '',
  endTime: '',
  slotDuration: '',
};

const DoctorAvailabilityForm = () => {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: null }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.doctorId) {
      newErrors.doctorId = 'Doctor ID is required';
    } else if (!/^\d+$/.test(formData.doctorId)) {
      newErrors.doctorId = 'Doctor ID must contain numbers only';
    }

    if (!formData.date) {
      newErrors.date = 'Availability date is required';
    } else if (formData.date < MIN_DATE) {
      newErrors.date = 'Availability date must be a future date';
    }

    if (!formData.startTime) newErrors.startTime = 'Start time is required';
    if (!formData.endTime) newErrors.endTime = 'End time is required';
    if (formData.startTime && formData.endTime && formData.endTime <= formData.startTime) {
      newErrors.endTime = 'End time cannot be less than or equal to start time';
    }

    if (!formData.slotDuration) newErrors.slotDuration = 'Please select a slot duration';

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage(null);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      await createAvailability({
        doctorId: Number(formData.doctorId),
        date: formData.date,
        startTime: formData.startTime,
        endTime: formData.endTime,
        slotDuration: Number(formData.slotDuration),
      });

      setStatusMessage({ type: 'success', text: 'Availability added successfully!' });
      setFormData((prev) => ({
        ...INITIAL_FORM_STATE,
        doctorId: prev.doctorId,
      }));
    } catch (error) {
      const message = error.response?.data?.message || 'Something went wrong. Please try again.';
      setStatusMessage({ type: 'error', text: message });
    }
  };

  return (
    <div className="availability-form-container">
      <h2>Doctor Slot Availability</h2>
      <p className="form-subtitle">Add a window of availability. The same Doctor ID can be added multiple times.</p>

      <form onSubmit={handleSubmit} className="availability-form" noValidate>
        <div className="form-group">
          <label htmlFor="doctorId">Doctor ID</label>
          <input
            type="text"
            inputMode="numeric"
            id="doctorId"
            name="doctorId"
            placeholder="e.g. 101"
            value={formData.doctorId}
            onChange={handleChange}
          />
          {errors.doctorId && <span className="error-text">{errors.doctorId}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="date">Availability Date</label>
          <input
            type="date"
            id="date"
            name="date"
            min={MIN_DATE}
            value={formData.date}
            onChange={handleChange}
          />
          {errors.date && <span className="error-text">{errors.date}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="startTime">Start Time</label>
            <input
              type="time"
              id="startTime"
              name="startTime"
              value={formData.startTime}
              onChange={handleChange}
            />
            {errors.startTime && <span className="error-text">{errors.startTime}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="endTime">End Time</label>
            <input
              type="time"
              id="endTime"
              name="endTime"
              value={formData.endTime}
              onChange={handleChange}
            />
            {errors.endTime && <span className="error-text">{errors.endTime}</span>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="slotDuration">Slot Duration (minutes)</label>
          <select
            id="slotDuration"
            name="slotDuration"
            value={formData.slotDuration}
            onChange={handleChange}
          >
            <option value="">Select duration</option>
            <option value="15">15 minutes</option>
            <option value="30">30 minutes</option>
            <option value="45">45 minutes</option>
            <option value="60">60 minutes</option>
          </select>
          {errors.slotDuration && <span className="error-text">{errors.slotDuration}</span>}
        </div>

        <button type="submit" className="btn-primary">
          Add Availability
        </button>

        {statusMessage && (
          <p className={statusMessage.type === 'success' ? 'status-success' : 'status-error'}>
            {statusMessage.text}
          </p>
        )}
      </form>
    </div>
  );
};

export default DoctorAvailabilityForm;
