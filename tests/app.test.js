const request = require('supertest');
const { app, resetTasks } = require('../src/app');

beforeEach(() => {
resetTasks();
});

describe('Mini alkalmazás végpontjai', () => {
test('GET /health - ok státuszt ad vissza', async () => {
const res = await request(app).get('/health');
expect(res.statusCode).toBe(200);
expect(res.body.status).toBe('ok');
});

test('GET /tasks - visszaadja a kezdeti feladatokat', async () => {
const res = await request(app).get('/tasks');
expect(res.statusCode).toBe(200);
expect(Array.isArray(res.body)).toBe(true);
expect(res.body.length).toBe(2);
});

test('POST /tasks - új feladatot hoz létre', async () => {
const res = await request(app)
  .post('/tasks')
  .send({ title: 'Sandbox deploy ellenőrzése' });
expect(res.statusCode).toBe(201);
expect(res.body.title).toBe('Sandbox deploy ellenőrzése');
expect(res.body.done).toBe(false);
});

test('POST /tasks - hibát ad üres title esetén', async () => {
const res = await request(app).post('/tasks').send({ title: '' });
expect(res.statusCode).toBe(400);
});
});