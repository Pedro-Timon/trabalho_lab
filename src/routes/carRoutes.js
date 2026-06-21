import express from 'express';

import {
    createCar,
    getCars
} from '../controllers/carController.js';

import { auth }
from '../middlewares/auth.js';

const router = express.Router();

router.post(
    '/',
    auth,
    createCar
);

router.get(
    '/',
    auth,
    getCars
);

export default router;