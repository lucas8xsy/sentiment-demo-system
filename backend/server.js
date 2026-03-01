const express = require('express');
const cors = require('cors');
const path = require('path');
const cron = require('node-cron');
const { fetchAllData } = require('../scripts/fetch-data');

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// 静态文件服务
app.use(express.static(path.join(__dirname, '../frontend/build')));

// API路由
app.get('/api/news', (req, res) => {
  const newsData = require('../data/news.json');
  res.json(newsData);
});

app.get('/api/sentiment', (req, res) => {
  const sentimentData = require('../data/sentiment.json');
  res.json(sentimentData);
});

app.post('/api/update', async (req, res) => {
  try {
    await fetchAllData();
    res.json({ success: true, message: '数据已更新' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// 每2小时自动更新数据
cron.schedule('0 */2 * * *', async () => {
  console.log('自动更新数据...');
  try {
    await fetchAllData();
    console.log('数据更新成功');
  } catch (error) {
    console.error('数据更新失败:', error);
  }
});

// 首页路由
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/build', 'index.html'));
});

// 初始化数据
fetchAllData().then(() => {
  app.listen(PORT, () => {
    console.log(`服务器运行在 http://localhost:${PORT}`);
  });
}).catch(error => {
  console.error('初始化数据失败:', error);
  app.listen(PORT, () => {
    console.log(`服务器运行在 http://localhost:${PORT} (数据初始化失败)`);
  });
});