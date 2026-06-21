describe('Users', () => {

    it('deve criar usuário',
    async () => {

        const response =
            await request(app)
            .post('/users')
            .send({
                name: 'Pedro',
                email: 'pedro@email.com',
                password: '123456'
            });

        expect(response.statusCode)
            .toBe(201);
    });

});