import express from 'express';
import { body } from 'express-validator';
import * as ticketController from '../controllers/ticketController.js';
import auth from '../middleware/auth.js';
import role from '../middleware/role.js';

const router = express.Router();

// Attendee books tickets for an event
router.post(
  '/book/:eventId',
  auth,
  role('attendee'),
  body('quantity').isInt({ min: 1 }),
  ticketController.bookTickets
);

// Attendee: list own bookings
router.get('/me', auth, ticketController.myBookings);

// Organizer: view bookings for their event
router.get('/event/:eventId', auth, role('organizer'), ticketController.bookingsForEvent);

// Cancel booking (attendee owner or organizer of event) 
router.post('/cancel/:bookingId', auth, ticketController.cancelBooking);

export default router;
