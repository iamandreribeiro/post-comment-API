import request from 'supertest';
import app from '../src/app.js';
import sequelize from '../src/database/config.js';

beforeAll(async () => {
  await sequelize.sync({ force: true });
});

afterAll(async () => {
  await sequelize.close();
});

describe('User and Auth Flow', () => {
  let userToken = '';

  it('Should create a user successfully', async () => {
    const res = await request(app)
      .post('/users')
      .send({
        name: 'testName',
        username: 'testUsername',
        password: 'testPassword',
      });

    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.username).toBe('testUsername');
  });

  it('Should not create a user with a duplicated username', async () => {
    const res = await request(app)
      .post('/users')
      .send({
        name: 'testName 2',
        username: 'testUsername',
        password: 'testPassword',
      });

    expect(res.statusCode).toEqual(409);
  });

  it('Should log in and return a token', async () => {
    const res = await request(app)
      .post('/auth/login')
      .send({
        username: 'testUsername',
        password: 'testPassword',
      });

    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('token');
    userToken = res.body.token;
  });

  it('Should create an authenticated post', async () => {
    const res = await request(app)
      .post('/posts')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        body: 'My first test post!',
      });

    expect(res.statusCode).toEqual(201);
    expect(res.body.body).toBe('My first test post!');
  });
});
