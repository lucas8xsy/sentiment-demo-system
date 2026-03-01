import React, { useState, useEffect } from 'react';
import { Layout, Typography, Card, Row, Col, Statistic, Table, Button } from 'antd';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ArrowUpOutlined, ArrowDownOutlined, InfoCircleOutlined } from '@ant-design/icons';
import axios from 'axios';
import dayjs from 'dayjs';
import './App.css';

const { Header, Content, Footer } = Layout;
const { Title, Text } = Typography;

function App() {
  const [news, setNews] = useState([]);
  const [sentimentStats, setSentimentStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(null);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 7200000); // 每2小时更新一次
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      // 尝试连接到本地API
      const apiUrl = window.location.origin.startsWith('http://localhost') 
        ? '/api' 
        : 'http://localhost:8080/api';

      const [newsResponse, sentimentResponse] = await Promise.all([
        axios.get(apiUrl + '/news'),
        axios.get(apiUrl + '/sentiment')
      ]);
      setNews(newsResponse.data);
      setSentimentStats(sentimentResponse.data);
      setLastUpdate(new Date());
    } catch (error) {
      console.error('获取数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case '利多': return '#52c41a';
      case '利空': return '#ff4d4f';
      case '中性': return '#faad14';
      default: return '#1890ff';
    }
  };

  const getSentimentIcon = (sentiment) => {
    switch (sentiment) {
      case '利多': return <ArrowUpOutlined style={{ color: '#52c41a' }} />;
      case '利空': return <ArrowDownOutlined style={{ color: '#ff4d4f' }} />;
      case '中性': return <InfoCircleOutlined style={{ color: '#faad14' }} />;
      default: return null;
    }
  };

  const newsColumns = [
    {
      title: '类别',
      dataIndex: 'category',
      key: 'category',
      width: 120,
    },
    {
      title: '标题',
      dataIndex: 'title',
      key: 'title',
      render: (text, record) => (
        <a href={record.link} target="_blank" rel="noopener noreferrer">
          {text}
        </a>
      ),
    },
    {
      title: '摘要',
      dataIndex: 'summary',
      key: 'summary',
      width: 300,
    },
    {
      title: '情感',
      dataIndex: 'sentiment',
      key: 'sentiment',
      width: 100,
      render: (sentiment) => (
        <span style={{ color: getSentimentColor(sentiment), fontWeight: 'bold' }}>
          {getSentimentIcon(sentiment)} {sentiment}
        </span>
      ),
    },
    {
      title: '来源',
      dataIndex: 'source',
      key: 'source',
      width: 120,
    },
    {
      title: '时间',
      dataIndex: 'timestamp',
      key: 'timestamp',
      width: 150,
      render: (time) => dayjs(time).format('YYYY-MM-DD HH:mm'),
    },
  ];

  const sentimentData = sentimentStats ? [
    { name: '加密货币', value: sentimentStats.crypto.positive, type: '利多' },
    { name: '加密货币', value: sentimentStats.crypto.negative, type: '利空' },
    { name: '加密货币', value: sentimentStats.crypto.neutral, type: '中性' },
    { name: '黄金', value: sentimentStats.gold.positive, type: '利多' },
    { name: '黄金', value: sentimentStats.gold.negative, type: '利空' },
    { name: '黄金', value: sentimentStats.gold.neutral, type: '中性' },
    { name: 'A股科技股', value: sentimentStats.chinaTech.positive, type: '利多' },
    { name: 'A股科技股', value: sentimentStats.chinaTech.negative, type: '利空' },
    { name: 'A股科技股', value: sentimentStats.chinaTech.neutral, type: '中性' },
    { name: '美股', value: sentimentStats.usStock.positive, type: '利多' },
    { name: '美股', value: sentimentStats.usStock.negative, type: '利空' },
    { name: '美股', value: sentimentStats.usStock.neutral, type: '中性' },
    { name: '国际重大新闻', value: sentimentStats.international.positive, type: '利多' },
    { name: '国际重大新闻', value: sentimentStats.international.negative, type: '利空' },
    { name: '国际重大新闻', value: sentimentStats.international.neutral, type: '中性' },
  ] : [];

  const COLORS = ['#52c41a', '#ff4d4f', '#faad14'];

  return (
    <Layout className="layout">
      <Header className="header">
        <div className="logo">
          <Title level={3} style={{ color: 'white', margin: 0 }}>
            📊 舆情演示系统
          </Title>
        </div>
        <div className="header-right">
          <Text style={{ color: 'white', marginRight: 16 }}>
            最后更新: {lastUpdate ? dayjs(lastUpdate).format('YYYY-MM-DD HH:mm') : '加载中...'}
          </Text>
          <Button type="primary" onClick={fetchData} loading={loading}>
            手动更新
          </Button>
        </div>
      </Header>
      
      <Content style={{ padding: '0 50px', marginTop: 24 }}>
        <div className="site-layout-content">
          {/* 统计卡片 */}
          <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
            <Col xs={24} sm={12} lg={6}>
              <Card bordered={false}>
                <Statistic
                  title="加密货币新闻"
                  value={sentimentStats?.crypto?.positive + sentimentStats?.crypto?.negative + sentimentStats?.crypto?.neutral || 0}
                  valueStyle={{ color: '#3f8600' }}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card bordered={false}>
                <Statistic
                  title="黄金新闻"
                  value={sentimentStats?.gold?.positive + sentimentStats?.gold?.negative + sentimentStats?.gold?.neutral || 0}
                  valueStyle={{ color: '#13c2c2' }}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card bordered={false}>
                <Statistic
                  title="A股科技股新闻"
                  value={sentimentStats?.chinaTech?.positive + sentimentStats?.chinaTech?.negative + sentimentStats?.chinaTech?.neutral || 0}
                  valueStyle={{ color: '#faad14' }}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6}>
              <Card bordered={false}>
                <Statistic
                  title="美股新闻"
                  value={sentimentStats?.usStock?.positive + sentimentStats?.usStock?.negative + sentimentStats?.usStock?.neutral || 0}
                  valueStyle={{ color: '#1890ff' }}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} lg={6} offset={0} style={{ marginLeft: 'auto', marginRight: 'auto' }}>
              <Card bordered={false}>
                <Statistic
                  title="国际重大新闻"
                  value={sentimentStats?.international?.positive + sentimentStats?.international?.negative + sentimentStats?.international?.neutral || 0}
                  valueStyle={{ color: '#722ed1' }}
                />
              </Card>
            </Col>
          </Row>

          {/* 图表区域 */}
          <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
            <Col xs={24} lg={12}>
              <Card title="各领域情感分布" bordered={false}>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={sentimentData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="value" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            </Col>
            <Col xs={24} lg={12}>
              <Card title="情感类型占比" bordered={false}>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: '利多', value: sentimentStats ? sentimentStats.crypto.positive + sentimentStats.gold.positive + sentimentStats.chinaTech.positive + sentimentStats.usStock.positive + sentimentStats.international.positive : 0 },
                        { name: '利空', value: sentimentStats ? sentimentStats.crypto.negative + sentimentStats.gold.negative + sentimentStats.chinaTech.negative + sentimentStats.usStock.negative + sentimentStats.international.negative : 0 },
                        { name: '中性', value: sentimentStats ? sentimentStats.crypto.neutral + sentimentStats.gold.neutral + sentimentStats.chinaTech.neutral + sentimentStats.usStock.neutral + sentimentStats.international.neutral : 0 },
                      ]}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      <Cell fill="#52c41a" />
                      <Cell fill="#ff4d4f" />
                      <Cell fill="#faad14" />
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Card>
            </Col>
          </Row>

          {/* 新闻列表 */}
          <Card title="最新新闻" bordered={false} style={{ marginBottom: 24 }}>
            <Table
              columns={newsColumns}
              dataSource={news}
              rowKey="id"
              loading={loading}
              pagination={{ pageSize: 10 }}
              scroll={{ x: 1200 }}
            />
          </Card>
        </div>
      </Content>

      <Footer style={{ textAlign: 'center', background: 'rgba(0, 0, 0, 0.1)', color: 'white' }}>
        <Text style={{ color: 'white' }}>
          轻量舆情演示系统 ©{new Date().getFullYear()} - 自动更新周期: 2小时
        </Text>
      </Footer>
    </Layout>
  );
}

export default App;