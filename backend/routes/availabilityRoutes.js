const express = require('express');
const router = express.Router();
const {
  createAvailability,
  getUniqueDoctorIds,
} = require('../controllers/availabilityController');

router.post('/', createAvailability);

router.get('/doctors', getUniqueDoctorIds);

module.exports = router;
