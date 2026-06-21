import express from 'express';

import carRoutes
from './routes/carRoutes.js';

import userRoutes
from './routes/userRoutes.js';

import authRoutes
from './routes/authRoutes.js';

import swaggerUi
from 'swagger-ui-express';

import swaggerSpec
from './docs/swagger.js';

const app = express();

app.use(express.json());

app.use('/auth', authRoutes);
app.use('/users', userRoutes);
app.use('/cars', carRoutes);
app.use(errorHandler);
app.use(limiter);
app.use(
    '/api-docs',
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);

export default app;