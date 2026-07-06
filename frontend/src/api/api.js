import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

export const createAvailability = (payload) => api.post('/availability', payload);
export const getUniqueDoctorIds = () => api.get('/availability/doctors');

export const getSlots = (doctorId, date) =>
  api.get('/bookings/slots', { params: { doctorId, date } });
export const createBooking = (payload) => api.post('/bookings', payload);

export default api;
