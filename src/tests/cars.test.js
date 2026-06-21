import request from 'supertest';
import app from '../src/app.js';

describe('Cars', () => {

    it('Deve criar carro', async () => {

        const response =
            await request(app)
                .post('/cars')
                .set(
                    'Authorization',
                    `Bearer ${token}`
                )
                .send({
                    name: 'Civic',
                    brand: 'Honda',
                    year: 2024
                });

        expect(
            response.statusCode
        ).toBe(201);
    });
});