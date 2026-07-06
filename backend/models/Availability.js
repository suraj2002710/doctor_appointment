const mongoose = require('mongoose');

const availabilitySchema = new mongoose.Schema(
  {
    doctorId: {
      type: Number,
      required: [true, 'Doctor ID is required'],
    },
    date: {
      type: Date,
      required: [true, 'Availability date is required'],
    },
    startTime: {
      type: String,
      required: [true, 'Start time is required'],
    },
    endTime: {
      type: String,
      required: [true, 'End time is required'],
    },
    slotDuration: {
      type: Number,
      enum: [15, 30, 45, 60],
      required: [true, 'Slot duration is required'],
    },
  },
  { timestamps: true }
);

availabilitySchema.index({ doctorId: 1, date: 1 });

module.exports = mongoose.model('Availability', availabilitySchema);
