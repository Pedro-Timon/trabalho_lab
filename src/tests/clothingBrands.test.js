describe('Clothing Brands', () => {

    it('deve criar marca',
    async () => {

        const response =
            await request(app)
            .post('/clothing-brands')
            .set(
                'Authorization',
                `Bearer ${token}`
            )
            .send({
                name: 'Nike',
                country: 'USA'
            });

        expect(response.statusCode)
            .toBe(201);
    });

});