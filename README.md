# 轻量舆情演示系统

一个用于展示加密货币、黄金、A股科技股和美股的实时舆情分析的演示系统。

## 功能特点

- 📊 **实时舆情分析**：自动抓取最新公开资讯
- 🤖 **AI情感判断**：判断新闻的利多/利空/中性
- 🎨 **炫酷仪表盘**：使用Recharts和Ant Design构建
- 📈 **图表可视化**：包括柱状图、饼图、折线图
- 🔄 **自动更新**：每2小时自动抓取最新数据
- 🚀 **轻量架构**：不需要数据库，成本低

## 技术栈

### 后端
- Node.js
- Express
- axios
- cheerio
- node-cron

### 前端
- React
- Ant Design
- Recharts
- Axios
- Day.js

## 快速开始

### 1. 安装依赖
```bash
cd sentiment-demo-system
npm install
cd frontend
npm install
cd ..
```

### 2. 启动开发服务器
```bash
npm run dev
```

### 3. 生产部署
```bash
npm run build
npm start
```

### 4. 手动更新数据
```bash
npm run update
```

## 项目结构

```
sentiment-demo-system/
├── backend/           # 后端服务器
├── frontend/          # 前端应用
├── scripts/           # 数据抓取和分析脚本
├── data/             # 数据存储（JSON文件）
├── package.json      # 项目配置
└── deploy.sh         # 部署脚本
```

## 部署

### 使用Vercel部署
```bash
chmod +x deploy.sh
./deploy.sh
```

### 使用Docker部署
```bash
# 构建镜像
docker build -t sentiment-demo .

# 运行容器
docker run -p 3000:3000 --name sentiment-demo-container sentiment-demo
```

## 数据来源

- **加密货币**：Cointelegraph
- **黄金**：World Gold Council
- **A股科技股**：新浪财经
- **美股**：CNBC

## 自定义配置

### 修改更新频率
在 `backend/server.js` 中修改定时任务：
```javascript
// 每2小时更新一次
cron.schedule('0 */2 * * *', async () => {
  await fetchAllData();
});
```

### 添加新数据源
在 `scripts/fetch-data.js` 中添加新的抓取函数：
```javascript
async function fetchNewSourceNews() {
  // 抓取逻辑
}
```

## 贡献

欢迎提交Issue和Pull Request！

## 许可证

MIT License