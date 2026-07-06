const Availability = require('../models/Availability');
const { timeToMinutes } = require('../utils/generateTimeSlots');

const createAvailability = async (req, res) => {
  try {
    const { doctorId, date, startTime, endTime, slotDuration } = req.body;

    if (doctorId === undefined || doctorId === null || doctorId === '') {
      return res.status(400).json({ message: 'Doctor ID is required' });
    }
    if (!Number.isInteger(Number(doctorId)) || Number(doctorId) <= 0) {
      return res.status(400).json({ message: 'Doctor ID must be a positive whole number' });
    }

    if (!date) {
      return res.status(400).json({ message: 'Availability date is required' });
    }
    const availabilityDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (availabilityDate < today || availabilityDate.toString() === 'Invalid Date') {
      return res.status(400).json({ message: 'Availability date must be a valid future date' });
    }

    if (!startTime || !endTime) {
      return res.status(400).json({ message: 'Start time and end time are required' });
    }
    if (timeToMinutes(endTime) <= timeToMinutes(startTime)) {
      return res.status(400).json({ message: 'End time cannot be less than or equal to start time' });
    }

    const allowedDurations = [15, 30, 45, 60];
    if (!allowedDurations.includes(Number(slotDuration))) {
      return res.status(400).json({ message: 'Slot duration must be one of 15, 30, 45, 60 minutes' });
    }

    const availability = await Availability.create({
      doctorId: Number(doctorId),
      date: availabilityDate,
      startTime,
      endTime,
      slotDuration: Number(slotDuration),
    });

    return res.status(201).json({
      message: 'Availability added successfully',
      data: availability,
    });
  } catch (error) {
    console.error('Error creating availability:', error.message);
    return res.status(500).json({ message: 'Server error while creating availability' });
  }
};

const getUniqueDoctorIds = async (req, res) => {
  try {
    const doctorIds = await Availability.distinct('doctorId');
    doctorIds.sort((a, b) => a - b);
    return res.status(200).json({ data: doctorIds });
  } catch (error) {
    console.error('Error fetching doctor IDs:', error.message);
    return res.status(500).json({ message: 'Server error while fetching doctor IDs' });
  }
};

module.exports = { createAvailability, getUniqueDoctorIds };
