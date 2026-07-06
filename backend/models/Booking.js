const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    doctorId: {
      type: Number,
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    slotStart: {
      type: String,
      required: true,
    },
    slotEnd: {
      type: String,
      required: true,
    },
    patientName: {
      type: String,
      required: [true, 'Patient name is required'],
      trim: true,
    },
    patientPhone: {
      type: String,
      required: [true, 'Patient phone number is required'],
      trim: true,
    },
  },
  { timestamps: true }
);

bookingSchema.index({ doctorId: 1, date: 1, slotStart: 1 }, { unique: true });

module.exports = mongoose.model('Booking', bookingSchema);
