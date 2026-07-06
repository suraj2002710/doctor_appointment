import { useEffect, useState } from 'react';
import { getUniqueDoctorIds, getSlots, createBooking } from '../api/api';
import { toISODateString, toFriendlyDateString, getTodayAtMidnight, addDays } from '../utils/dateUtils';
import ConfirmModal from './ConfirmModal';
import './AppointmentBooking.css';

const AppointmentBooking = () => {
  const [doctorIds, setDoctorIds] = useState([]);
  const [selectedDoctorId, setSelectedDoctorId] = useState('');
  const [currentDate, setCurrentDate] = useState(getTodayAtMidnight());
  const [slots, setSlots] = useState([]);
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [banner, setBanner] = useState(null);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await getUniqueDoctorIds();
        setDoctorIds(res.data.data);
      } catch (err) {
        console.error('Failed to load doctor list', err);
      }
    };
    fetchDoctors();
  }, []);

  useEffect(() => {
    if (!selectedDoctorId) {
      setSlots([]);
      return;
    }

    const fetchSlots = async () => {
      setIsLoadingSlots(true);
      setBanner(null);
      try {
        const res = await getSlots(selectedDoctorId, toISODateString(currentDate));
        setSlots(res.data.data);
      } catch (err) {
        console.error('Failed to load slots', err);
        setSlots([]);
      } finally {
        setIsLoadingSlots(false);
      }
    };
    fetchSlots();
  }, [selectedDoctorId, currentDate]);

  const handlePrevDay = () => setCurrentDate((prev) => addDays(prev, -1));
  const handleNextDay = () => setCurrentDate((prev) => addDays(prev, 1));

  const isPrevDisabled = toISODateString(currentDate) <= toISODateString(getTodayAtMidnight());

  const handleSlotClick = (slot) => {
    if (slot.isBooked) return;
    setSelectedSlot(slot);
  };

  const handleConfirmBooking = async ({ patientName, patientPhone }) => {
    setIsSubmitting(true);
    try {
      await createBooking({
        doctorId: selectedDoctorId,
        date: toISODateString(currentDate),
        slotStart: selectedSlot.start,
        slotEnd: selectedSlot.end,
        patientName,
        patientPhone,
      });

      setSlots((prev) =>
        prev.map((s) => (s.start === selectedSlot.start ? { ...s, isBooked: true } : s))
      );
      setBanner({ type: 'success', text: `Appointment confirmed for ${selectedSlot.start} - ${selectedSlot.end}!` });
      setSelectedSlot(null);
    } catch (err) {
      const message = err.response?.data?.message || 'Booking failed. Please try again.';
      setBanner({ type: 'error', text: message });
      setSelectedSlot(null);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="booking-container">
      <h2>Book an Appointment</h2>

      <div className="form-group doctor-select-group">
        <label htmlFor="doctorSelect">Select Doctor</label>
        <select
          id="doctorSelect"
          value={selectedDoctorId}
          onChange={(e) => {
            setSelectedDoctorId(e.target.value);
            setBanner(null);
          }}
        >
          <option value="">-- Choose a Doctor ID --</option>
          {doctorIds.map((id) => (
            <option key={id} value={id}>
              Doctor #{id}
            </option>
          ))}
        </select>
      </div>

      {selectedDoctorId && (
        <>
          <div className="date-nav">
            <button className="btn-secondary" onClick={handlePrevDay} disabled={isPrevDisabled}>
              ◀ PREVIOUS
            </button>
            <span className="date-label">{toFriendlyDateString(currentDate)}</span>
            <button className="btn-secondary" onClick={handleNextDay}>
              NEXT ▶
            </button>
          </div>

          {banner && (
            <p className={banner.type === 'success' ? 'status-success' : 'status-error'}>{banner.text}</p>
          )}

          <div className="slots-section">
            {isLoadingSlots ? (
              <p className="info-text">Loading slots...</p>
            ) : slots.length === 0 ? (
              <p className="info-text">No slots available for this date.</p>
            ) : (
              <div className="slots-grid">
                {slots.map((slot) => (
                  <button
                    key={slot.start}
                    className={`slot-chip ${slot.isBooked ? 'slot-booked' : 'slot-available'}`}
                    disabled={slot.isBooked}
                    onClick={() => handleSlotClick(slot)}
                  >
                    {slot.start} - {slot.end}
                    {slot.isBooked && <span className="booked-label">Booked</span>}
                  </button>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {selectedSlot && (
        <ConfirmModal
          slot={selectedSlot}
          doctorId={selectedDoctorId}
          dateLabel={toFriendlyDateString(currentDate)}
          onConfirm={handleConfirmBooking}
          onCancel={() => setSelectedSlot(null)}
          isSubmitting={isSubmitting}
        />
      )}
    </div>
  );
};

export default AppointmentBooking;
