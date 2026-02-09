import express from 'express';
import morgan from 'morgan';
import userRoutes from './routes/userRoutes.js';
import eventRoutes from './routes/eventRoutes.js';
import ticketRoutes from './routes/ticketRoutes.js';
import notFound from './middleware/404handler.js';
import errorHandler from './middleware/errorHandler.js';
import logger from './middleware/logger.js';

const app = express();

app.use(express.json());
app.use(morgan('dev'));
app.use(logger);

// routes
app.use('/api/users', userRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/tickets', ticketRoutes);

// 404 + error handlers
app.use(notFound);
app.use(errorHandler);

export default app;

