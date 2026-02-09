import express from 'express';
import { body } from 'express-validator';
import * as userController from '../controllers/userController.js';

const router = express.Router();

/**
 * Register: body { name, email, password, role }
 * role: 'organizer' | 'attendee'
 */
router.post(
  '/register',
  body('name').isString().notEmpty(),
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  body('role').isIn(['organizer', 'attendee']),
  userController.register
);

router.post(
  '/login',
  body('email').isEmail(),
  body('password').isString().notEmpty(),
  userController.login
);

export default router;
