describe('Auth', () => {

    it('deve realizar login',
    async () => {

        const response =
            await request(app)
            .post('/auth/login')
            .send({
                email: 'admin@email.com',
                password: '123456'
            });

        expect(response.statusCode)
            .toBe(200);

        expect(response.body.token)
            .toBeDefined();
    });

});