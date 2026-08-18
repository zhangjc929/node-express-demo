const express = require('express');
const usersRouter = require('./routes/users');

// 工厂函数：测试时由 supertest 调用，直接拿到 app 实例，不监听端口
function createApp() {
  const app = express();

  app.use(express.json());

  // 健康检查
  app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  // 业务路由
  app.use('/api/users', usersRouter);

  return app;
}

// 仅当本文件被「直接运行」时才监听端口（node src/app.js）
// 被 require 时（测试）不监听，避免端口占用
if (require.main === module) {
  const port = process.env.PORT || 3000;
  createApp().listen(port, () => {
    console.log(`Server listening on http://localhost:${port}`);
  });
}

module.exports = createApp;
