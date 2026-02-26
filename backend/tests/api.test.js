const request = require('supertest');

jest.mock('../src/services/authService', () => ({
  registerUser: jest.fn(async ({ email }) => ({ id: 1, email, role: 'user' })),
  loginUser: jest.fn(async () => ({ userId: 1, otp: '123456' })),
  verifyEmailOtp: jest.fn(async () => ({ accessToken: 'a', refreshToken: 'r', requiresTotp: false })),
  setupTotp: jest.fn(async () => ({ secret: 'ABC', otpauthUrl: 'url' })),
  verifyTotp: jest.fn(async () => ({ accessToken: 'a', refreshToken: 'r' })),
  refreshAuthToken: jest.fn(async () => ({ accessToken: 'a2', refreshToken: 'r2' })),
  logout: jest.fn(async () => undefined)
}));

jest.mock('../src/services/adminService', () => ({
  loginBypass: jest.fn(async () => ({ accessToken: 'admin-token', refreshToken: 'admin-refresh' })),
  getAuditLogs: jest.fn(async () => [{ id: 1, action: 'admin.login_bypass', status: 'SUCCESS' }])
}));

jest.mock('../src/services/chatService', () => ({
  sendMessage: jest.fn(async () => ({ id: 1 })),
  history: jest.fn(async () => []),
  moderate: jest.fn(async () => ({ queued: true }))
}));

jest.mock('../src/services/socialService', () => ({
  getProfile: jest.fn(async () => ({ id: 2 })),
  updateProfile: jest.fn(async () => ({ id: 2, bio: 'x' })),
  createPost: jest.fn(async () => ({ id: 3 })),
  feed: jest.fn(async () => []),
  likePost: jest.fn(async () => undefined),
  commentPost: jest.fn(async () => ({ id: 4 })),
  follow: jest.fn(async () => undefined),
  unfollow: jest.fn(async () => undefined)
}));

jest.mock('../src/services/enterpriseService', () => ({
  dashboard: jest.fn(async () => ({ users: 1 })),
  addUser: jest.fn(async () => undefined),
  removeUser: jest.fn(async () => undefined),
  reports: jest.fn(async () => [{ format: 'csv' }])
}));

jest.mock('../src/utils/jwt', () => ({
  ...jest.requireActual('../src/utils/jwt'),
  verifyAccessToken: jest.fn(() => ({ sub: 1, role: 'admin' }))
}));

const app = require('../src/app');

describe('API endpoints', () => {
  test('auth flow endpoints', async () => {
    await request(app).post('/register').send({ email: 'u@e.com', password: 'Password123!' }).expect(201);
    await request(app).post('/login').send({ email: 'u@e.com', password: 'Password123!' }).expect(200);
    await request(app).post('/verify-otp').send({ userId: 1, code: '123456' }).expect(200);
    await request(app).post('/setup-totp').send({ userId: 1 }).expect(200);
    await request(app).post('/verify-totp').send({ userId: 1, token: '123456' }).expect(200);
    await request(app).post('/refresh-token').send({ refreshToken: 'x' }).expect(200);
    await request(app).post('/logout').send({ refreshToken: 'x' }).expect(200);
  });

  test('admin endpoints', async () => {
    await request(app).post('/admin/login-bypass').send({ email: 'save4rever@gmail.com', password: '#Save#12@@' }).expect(200);
    await request(app).get('/admin/audit-logs').set('Authorization', 'Bearer t').expect(200);
  });

  test('chat/social/enterprise endpoints', async () => {
    await request(app).post('/chat/send').set('Authorization', 'Bearer t').send({ conversationId: 'c', message: 'hello' }).expect(201);
    await request(app).get('/chat/history?conversationId=c').set('Authorization', 'Bearer t').expect(200);
    await request(app).post('/chat/moderate').set('Authorization', 'Bearer t').send({ messageId: 1, reason: 'abuse' }).expect(200);
    await request(app).get('/users/1/profile').set('Authorization', 'Bearer t').expect(200);
    await request(app).post('/users/1/profile').set('Authorization', 'Bearer t').send({ bio: 'bio' }).expect(200);
    await request(app).get('/feed').set('Authorization', 'Bearer t').expect(200);
    await request(app).post('/feed').set('Authorization', 'Bearer t').send({ content: 'post' }).expect(201);
    await request(app).post('/feed/1/like').set('Authorization', 'Bearer t').expect(200);
    await request(app).post('/feed/1/comment').set('Authorization', 'Bearer t').send({ comment: 'nice' }).expect(201);
    await request(app).post('/follow').set('Authorization', 'Bearer t').send({ userId: 3 }).expect(200);
    await request(app).post('/unfollow').set('Authorization', 'Bearer t').send({ userId: 3 }).expect(200);
    await request(app).get('/enterprise/dashboard').set('Authorization', 'Bearer t').expect(200);
    await request(app).post('/enterprise/add-user').set('Authorization', 'Bearer t').send({ userId: 2, role: 'member' }).expect(200);
    await request(app).post('/enterprise/remove-user').set('Authorization', 'Bearer t').send({ userId: 2 }).expect(200);
    await request(app).get('/enterprise/reports').set('Authorization', 'Bearer t').expect(200);

    await request(app).post('/subscribe').set('Authorization', 'Bearer t').send({ tier: 'premium' }).expect(200);
    await request(app).get('/subscription').set('Authorization', 'Bearer t').expect(200);
    await request(app).post('/cancel').set('Authorization', 'Bearer t').expect(200);

  });
});
