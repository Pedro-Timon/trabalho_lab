describe('Motorcycles', () => {

    it('deve criar moto',
    async () => {

        const response =
            await request(app)
            .post('/motorcycles')
            .set(
                'Authorization',
                `Bearer ${token}`
            )
            .send({
                name: 'CB500',
                brand: 'Honda'
            });

        expect(response.statusCode)
            .toBe(201);
    });

});