import dotenv from 'dotenv';

dotenv.config();

import app from './app.js';

import connectMongo
from './config/mongodb.js';

connectMongo();

app.listen(3000, () => {
    console.log(
        'Servidor rodando'
    );
});