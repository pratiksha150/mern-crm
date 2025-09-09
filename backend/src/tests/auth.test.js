const request = require('supertest');
const app = require('../app');

describe('Auth', () => {
	it('registers and logs in a user', async () => {
		const email = `test${Date.now()}@ex.com`;
		await request(app).post('/api/auth/register').send({ name: 'Test', email, password: 'pass1234' }).expect(201);
		const res = await request(app).post('/api/auth/login').send({ email, password: 'pass1234' }).expect(200);
		expect(res.body.token).toBeDefined();
		expect(res.body.user.email).toBe(email);
	});
});


