const Availability = require('../models/Availability');
const Booking = require('../models/Booking');
const { generateTimeSlots } = require('../utils/generateTimeSlots');

const normalizeDate = (dateInput) => {
  const d = new Date(dateInput);
  d.setUTCHours(0, 0, 0, 0);
  return d;
};

const getSlotsForDoctor = async (req, res) => {
  try {
    const { doctorId, date } = req.query;

    if (!doctorId || !date) {
      return res.status(400).json({ message: 'doctorId and date query params are required' });
    }

    const targetDate = normalizeDate(date);
    const nextDay = new Date(targetDate);
    nextDay.setUTCDate(nextDay.getUTCDate() + 1);

    const availabilityWindows = await Availability.find({
      doctorId: Number(doctorId),
      date: { $gte: targetDate, $lt: nextDay },
    });

    let allSlots = [];
    availabilityWindows.forEach((window) => {
      const slots = generateTimeSlots(window.startTime, window.endTime, window.slotDuration);
      allSlots = allSlots.concat(slots);
    });

    const uniqueSlotsMap = new Map();
    allSlots.forEach((slot) => uniqueSlotsMap.set(slot.start, slot));
    const uniqueSlots = Array.from(uniqueSlotsMap.values()).sort((a, b) =>
      a.start.localeCompare(b.start)
    );

    const existingBookings = await Booking.find({
      doctorId: Number(doctorId),
      date: { $gte: targetDate, $lt: nextDay },
    });
    const bookedStartTimes = new Set(existingBookings.map((b) => b.slotStart));

    const slotsWithStatus = uniqueSlots.map((slot) => ({
      start: slot.start,
      end: slot.end,
      isBooked: bookedStartTimes.has(slot.start),
    }));

    return res.status(200).json({ data: slotsWithStatus });
  } catch (error) {
    console.error('Error fetching slots:', error.message);
    return res.status(500).json({ message: 'Server error while fetching slots' });
  }
};

const createBooking = async (req, res) => {
  try {
    const { doctorId, date, slotStart, slotEnd, patientName, patientPhone } = req.body;

    if (!doctorId || !date || !slotStart || !slotEnd) {
      return res.status(400).json({ message: 'doctorId, date, slotStart and slotEnd are required' });
    }
    if (!patientName || !patientName.trim()) {
      return res.status(400).json({ message: 'Patient name is required' });
    }
    if (!patientPhone || !patientPhone.trim()) {
      return res.status(400).json({ message: 'Patient phone number is required' });
    }

    const targetDate = normalizeDate(date);

    const booking = await Booking.create({
      doctorId: Number(doctorId),
      date: targetDate,
      slotStart,
      slotEnd,
      patientName: patientName.trim(),
      patientPhone: patientPhone.trim(),
    });

    return res.status(201).json({
      message: 'Appointment booked successfully',
      data: booking,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: 'This slot has just been booked by someone else. Please choose another slot.' });
    }
    console.error('Error creating booking:', error.message);
    return res.status(500).json({ message: 'Server error while creating booking' });
  }
};

module.exports = { getSlotsForDoctor, createBooking };
