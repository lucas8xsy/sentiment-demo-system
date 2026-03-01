// 备用新闻数据，用于演示
const fallbackNews = [
  // 加密货币
  {
    id: `crypto-fallback-1`,
    category: '加密货币',
    title: '比特币突破68000美元，再创历史新高',
    link: 'https://cointelegraph.com/news/bitcoin-breaks-68000-dollars-record-high',
    summary: '比特币突破68000美元，再创历史新高，投资者对加密货币的信心增强。',
    sentiment: '利多',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    source: 'Cointelegraph'
  },
  {
    id: `crypto-fallback-2`,
    category: '加密货币',
    title: '以太坊合并后性能提升，价格上涨',
    link: 'https://cointelegraph.com/news/ethereum-merge-performance-improvement-price-rise',
    summary: '以太坊合并后性能提升，交易费用降低，价格上涨超过10%。',
    sentiment: '利多',
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    source: 'Cointelegraph'
  },
  {
    id: `crypto-fallback-3`,
    category: '加密货币',
    title: '监管机构加强对加密货币交易所的监管',
    link: 'https://cointelegraph.com/news/regulatory-bodies-strengthen-regulation-of-cryptocurrency-exchanges',
    summary: '多个国家监管机构加强对加密货币交易所的监管，可能影响市场流动性。',
    sentiment: '利空',
    timestamp: new Date(Date.now() - 10800000).toISOString(),
    source: 'Cointelegraph'
  },
  {
    id: `crypto-fallback-4`,
    category: '加密货币',
    title: '比特币波动加剧，投资者保持谨慎',
    link: 'https://cointelegraph.com/news/bitcoin-volatility-intensifies-investors-remain-cautious',
    summary: '比特币价格波动加剧，投资者对市场前景保持谨慎态度。',
    sentiment: '中性',
    timestamp: new Date(Date.now() - 14400000).toISOString(),
    source: 'Cointelegraph'
  },
  // 黄金
  {
    id: `gold-fallback-1`,
    category: '黄金',
    title: '美联储加息预期降温，黄金价格上涨',
    link: 'https://www.gold.org/news/federal-reserve-interest-rate-hike-expectations-cool-gold-prices-rise',
    summary: '美联储加息预期降温，美元走弱，黄金价格上涨。',
    sentiment: '利多',
    timestamp: new Date(Date.now() - 5400000).toISOString(),
    source: 'World Gold Council'
  },
  {
    id: `gold-fallback-2`,
    category: '黄金',
    title: '全球经济复苏预期增强，黄金需求上升',
    link: 'https://www.gold.org/news/global-economic-recovery-expectations-strengthen-gold-demand-rise',
    summary: '全球经济复苏预期增强，黄金需求上升，价格上涨。',
    sentiment: '利多',
    timestamp: new Date(Date.now() - 9000000).toISOString(),
    source: 'World Gold Council'
  },
  {
    id: `gold-fallback-3`,
    category: '黄金',
    title: '美元走强，黄金价格承压下跌',
    link: 'https://www.gold.org/news/us-dollar-strengthens-gold-prices-under-pressure-to-fall',
    summary: '美元走强，黄金价格承压下跌，投资者转向美元资产。',
    sentiment: '利空',
    timestamp: new Date(Date.now() - 12600000).toISOString(),
    source: 'World Gold Council'
  },
  // A股科技股
  {
    id: `chinaTech-fallback-1`,
    category: 'A股科技股',
    title: '人工智能概念股持续走强，多家公司公布AI相关进展',
    link: 'https://finance.sina.com.cn/stock/2024-01-15/doc-iahfqyqc1234567.shtml',
    summary: '人工智能概念股持续走强，多家公司公布AI相关进展，股价上涨。',
    sentiment: '利多',
    timestamp: new Date(Date.now() - 1800000).toISOString(),
    source: '新浪财经'
  },
  {
    id: `chinaTech-fallback-2`,
    category: 'A股科技股',
    title: '芯片产业政策支持力度加大，相关个股上涨',
    link: 'https://finance.sina.com.cn/stock/2024-01-14/doc-iahfqyqb7890123.shtml',
    summary: '芯片产业政策支持力度加大，相关个股上涨，行业前景看好。',
    sentiment: '利多',
    timestamp: new Date(Date.now() - 5400000).toISOString(),
    source: '新浪财经'
  },
  {
    id: `chinaTech-fallback-3`,
    category: 'A股科技股',
    title: '部分科技股财报不佳，股价下跌',
    link: 'https://finance.sina.com.cn/stock/2024-01-13/doc-iahfqyqd7890123.shtml',
    summary: '部分科技股财报不佳，股价下跌，市场担忧情绪升温。',
    sentiment: '利空',
    timestamp: new Date(Date.now() - 9000000).toISOString(),
    source: '新浪财经'
  },
  {
    id: `chinaTech-fallback-4`,
    category: 'A股科技股',
    title: '科技股整体表现平稳，投资者观望情绪浓厚',
    link: 'https://finance.sina.com.cn/stock/2024-01-12/doc-iahfqyqe7890123.shtml',
    summary: '科技股整体表现平稳，投资者观望情绪浓厚，交易量减少。',
    sentiment: '中性',
    timestamp: new Date(Date.now() - 12600000).toISOString(),
    source: '新浪财经'
  },
  // 美股
  {
    id: `usStock-fallback-1`,
    category: '美股',
    title: '科技巨头财报超预期，纳斯达克指数上涨',
    link: 'https://www.cnbc.com/2024/01/15/tech-giants-earnings-exceed-expectations-nasdaq-index-rises.html',
    summary: '科技巨头财报超预期，纳斯达克指数上涨超过2%。',
    sentiment: '利多',
    timestamp: new Date(Date.now() - 2700000).toISOString(),
    source: 'CNBC'
  },
  {
    id: `usStock-fallback-2`,
    category: '美股',
    title: '美联储维持利率不变，市场信心增强',
    link: 'https://www.cnbc.com/2024/01/14/federal-reserve-keeps-interest-rates-unchanged-market-confidence-boosted.html',
    summary: '美联储维持利率不变，市场信心增强，美股三大指数上涨。',
    sentiment: '利多',
    timestamp: new Date(Date.now() - 6300000).toISOString(),
    source: 'CNBC'
  },
  {
    id: `usStock-fallback-3`,
    category: '美股',
    title: '通胀数据高于预期，市场担忧利率上升',
    link: 'https://www.cnbc.com/2024/01/13/inflation-data-higher-than-expected-market-concerns-rise-interest-rates.html',
    summary: '通胀数据高于预期，市场担忧利率上升，美股三大指数下跌。',
    sentiment: '利空',
    timestamp: new Date(Date.now() - 9900000).toISOString(),
    source: 'CNBC'
  },
  {
    id: `usStock-fallback-4`,
    category: '美股',
    title: '美股波动加剧，投资者保持谨慎',
    link: 'https://www.cnbc.com/2024/01/12/us-stock-volatility-intensifies-investors-remain-cautious.html',
    summary: '美股波动加剧，投资者对经济前景保持谨慎态度。',
    sentiment: '中性',
    timestamp: new Date(Date.now() - 13500000).toISOString(),
    source: 'CNBC'
  }
];

// 导出备用数据
module.exports = {
  fallbackNews
};