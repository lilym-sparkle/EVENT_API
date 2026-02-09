import express from 'express';
import { body, query } from 'express-validator';
import * as eventController from '../controllers/eventController.js';
import auth from '../middleware/auth.js';
import role from '../middleware/role.js';

const router = express.Router();

// Public: list/search events
router.get(
  '/',
  // optional query validators
  query('q').optional().isString(),
  query('category').optional().isString(),
  query('venue').optional().isString(),
  query('date_from').optional().isISO8601(),
  query('date_to').optional().isISO8601(),
  eventController.listEvents
);

// Public: get event by id
router.get('/:id', eventController.getEvent);

// Organizer only: create
router.post(
  '/',
  auth,
  role('organizer'),
  body('title').isString().notEmpty(),
  body('start_at').isISO8601(),
  body('capacity').isInt({ min: 0 }),
  eventController.createEvent
);

// Organizer only: update (owner enforced in controller)
router.patch('/:id', auth, role('organizer'), eventController.updateEvent);

// Organizer only: delete
router.delete('/:id', auth, role('organizer'), eventController.deleteEvent);

export default router;
``