const timeToMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

const minutesToTime = (totalMinutes) => {
  const hours = Math.floor(totalMinutes / 60)
    .toString()
    .padStart(2, '0');
  const minutes = (totalMinutes % 60).toString().padStart(2, '0');
  return `${hours}:${minutes}`;
};

const generateTimeSlots = (startTime, endTime, slotDuration) => {
  const slots = [];
  let cursor = timeToMinutes(startTime);
  const end = timeToMinutes(endTime);

  while (cursor + slotDuration <= end) {
    slots.push({
      start: minutesToTime(cursor),
      end: minutesToTime(cursor + slotDuration),
    });
    cursor += slotDuration;
  }

  return slots;
};

module.exports = { generateTimeSlots, timeToMinutes, minutesToTime };
