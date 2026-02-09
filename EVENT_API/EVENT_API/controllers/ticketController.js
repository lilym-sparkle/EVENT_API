import { validationResult } from 'express-validator';
import { v4 as uuidv4 } from 'uuid';
import db from '../database/memory.js';

/**
 * Book tickets (simple atomic checks using synchronous in-memory operations)
 * Body: { quantity }
 */
export function bookTickets(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { eventId } = req.params;
    const { quantity } = req.body;
    const q = Number(quantity);

    const event = db.events.find((e) => e.id === eventId);
    if (!event) return res.status(404).json({ error: 'Event not found' });
    if (event.status !== 'published') return res.status(409).json({ error: 'Event not open for booking' });

    // compute sold seats
    const sold = db.bookings
      .filter((b) => b.event_id === eventId && b.status === 'confirmed')
      .reduce((s, b) => s + b.quantity, 0);

    const available = event.capacity - sold;
    if (available < q) return res.status(409).json({ error: 'Not enough seats', available });

    const booking = {
      id: uuidv4(),
      event_id: eventId,
      attendee_id: req.user.id,
      quantity: q,
      total_price_cents: (event.price_cents || 0) * q,
      status: 'confirmed', // in real app: 'pending' until payment
      created_at: new Date().toISOString()
    };

    db.bookings.push(booking);
    return res.status(201).json({ booking });
  } catch (err) {
    next(err);
  }
}

export function myBookings(req, res, next) {
  try {
    const my = db.bookings.filter((b) => b.attendee_id === req.user.id);
    res.json({ data: my });
  } catch (err) {
    next(err);
  }
}

export function bookingsForEvent(req, res, next) {
  try {
    const { eventId } = req.params;
    const event = db.events.find((e) => e.id === eventId);
    if (!event) return res.status(404).json({ error: 'Event not found' });
    if (event.organizer_id !== req.user.id) return res.status(403).json({ error: 'Forbidden' });

    const bookings = db.bookings.filter((b) => b.event_id === eventId);
    res.json({ data: bookings });
  } catch (err) {
    next(err);
  }
}

export function cancelBooking(req, res, next) {
  try {
    const { bookingId } = req.params;
    const booking = db.bookings.find((b) => b.id === bookingId);
    if (!booking) return res.status(404).json({ error: 'Booking not found' });

    const event = db.events.find((e) => e.id === booking.event_id);
    // allowed if requester is attendee owner or organizer of the event
    if (req.user.id !== booking.attendee_id && (!event || event.organizer_id !== req.user.id)) {
      return res.status(403).json({ error: 'Forbidden' });
    }

    booking.status = 'cancelled';
    booking.cancelled_at = new Date().toISOString();
    return res.json({ booking });
  } catch (err) {
    next(err);
  }
}
