const express = require('express');
const router = express.Router();
const { getSlotsForDoctor, createBooking } = require('../controllers/bookingController');

router.get('/slots', getSlotsForDoctor);

router.post('/', createBooking);

module.exports = router;
