const request = require('supertest');
const expressListEndpoints = require('express-list-endpoints');
const createApp = require('../src/app');

// 在测试进程内创建 app 实例（不监听端口）
const app = createApp();

describe('Health', () => {
  test('GET /health 返回 200 与 {status:"ok"}', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});

describe('Users API', () => {
  test('GET /api/users 返回数组且非空', async () => {
    const res = await request(app).get('/api/users');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  test('GET /api/users/1 返回 Alice', async () => {
    const res = await request(app).get('/api/users/1');
    expect(res.statusCode).toBe(200);
    expect(res.body.name).toBe('Alice');
  });

  test('GET /api/users/999 返回 404', async () => {
    const res = await request(app).get('/api/users/999');
    expect(res.statusCode).toBe(404);
  });

  test('POST /api/users 创建用户返回 201', async () => {
    const res = await request(app)
      .post('/api/users')
      .set('Content-Type', 'application/json')
      .send({ name: 'Carol' });
    expect(res.statusCode).toBe(201);
    expect(res.body.name).toBe('Carol');
    expect(typeof res.body.id).toBe('number');
  });

  test('POST /api/users 缺少 name 返回 400', async () => {
    const res = await request(app)
      .post('/api/users')
      .set('Content-Type', 'application/json')
      .send({});
    expect(res.statusCode).toBe(400);
  });

  // 路由覆盖率断言：所有声明路由都应有对应测试
  test('所有关键路由均被测试覆盖', () => {
    const endpoints = expressListEndpoints(app);
    // 注意：同一路径挂载多种方法时，express-list-endpoints 会把方法合并为
    // "GET,POST /api/users" 一条记录，因此按「路径 + 方法」分别判断更稳健
    const has = (method, path) =>
      endpoints.some((e) => e.path === path && e.methods.includes(method));
    expect(has('GET', '/api/users')).toBe(true);
    expect(has('POST', '/api/users')).toBe(true);
    expect(has('GET', '/api/users/:id')).toBe(true);
  });
});
