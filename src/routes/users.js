const express = require('express');
const router = express.Router();

// 内存数据，仅用于演示（真实项目应接数据库 + 依赖注入）
let users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
];

// GET /api/users → 返回列表
router.get('/', (req, res) => {
  res.json(users);
});

// GET /api/users/:id → 返回单个，找不到返回 404
router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((u) => u.id === id);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json(user);
});

// POST /api/users → 创建，缺 name 返回 400
router.post('/', (req, res) => {
  const { name } = req.body || {};
  if (!name) {
    return res.status(400).json({ error: 'name is required' });
  }
  const user = { id: users.length + 1, name };
  users.push(user);
  res.status(201).json(user);
});

module.exports = router;
