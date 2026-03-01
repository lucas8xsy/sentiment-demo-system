const fs = require('fs');
const path = require('path');
const axios = require('axios');
const cheerio = require('cheerio');

// 确保数据目录存在
const dataDir = path.join(__dirname, '../data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// 分析新闻情感的简单AI模型
function analyzeSentiment(text) {
  const positiveWords = ['上涨', '利好', '增长', '创新高', '强劲', '乐观', '买入', '上涨', '突破'];
  const negativeWords = ['下跌', '利空', '下降', '创新低', '疲软', '悲观', '卖出', '暴跌', '跳水'];

  let positiveCount = 0;
  let negativeCount = 0;

  positiveWords.forEach(word => {
    const regex = new RegExp(word, 'g');
    const matches = text.match(regex);
    if (matches) positiveCount += matches.length;
  });

  negativeWords.forEach(word => {
    const regex = new RegExp(word, 'g');
    const matches = text.match(regex);
    if (matches) negativeCount += matches.length;
  });

  if (positiveCount > negativeCount) return '利多';
  if (negativeCount > positiveCount) return '利空';
  return '中性';
}

// 生成短摘要
function generateSummary(text) {
  const sentences = text.split(/[。！？]/).filter(s => s.trim());
  return sentences.slice(0, 2).join('。') + '。';
}

// 抓取加密货币新闻
async function fetchCryptoNews() {
  try {
    const response = await axios.get('https://cointelegraph.com/');
    const $ = cheerio.load(response.data);
    const news = [];

    $('.post-card').each((index, element) => {
      if (index < 5) {
        const title = $(element).find('[data-testid="post-card-title"]').text().trim();
        const link = $(element).find('a').attr('href');
        const summary = $(element).find('[data-testid="post-card-preview-text"]').text().trim();
        const sentiment = analyzeSentiment(title + ' ' + summary);
        
        news.push({
          id: `crypto-${Date.now()}-${index}`,
          category: '加密货币',
          title,
          link: `https://cointelegraph.com${link}`,
          summary: summary || generateSummary(title),
          sentiment,
          timestamp: new Date().toISOString(),
          source: 'Cointelegraph'
        });
      }
    });

    return news;
  } catch (error) {
    console.error('抓取加密货币新闻失败:', error);
    return [];
  }
}

// 抓取黄金新闻
async function fetchGoldNews() {
  try {
    const response = await axios.get('https://www.gold.org/');
    const $ = cheerio.load(response.data);
    const news = [];

    // 尝试不同的新闻选择器
    const possibleSelectors = [
      '.news-list .news-item',
      '.latest-news article',
      'article',
      'div[class*="news"]',
      'h3 a'
    ];

    let foundNews = 0;
    for (const selector of possibleSelectors) {
      $(selector).each((index, element) => {
        if (foundNews < 5) {
          let title = '';
          let link = '';
          
          if ($(element).is('a')) {
            title = $(element).text().trim();
            link = $(element).attr('href');
          } else {
            title = $(element).find('h3').text().trim() || $(element).find('h2').text().trim() || $(element).find('a').text().trim();
            link = $(element).find('a').attr('href');
          }

          if (title && link) {
            const summary = generateSummary(title);
            const sentiment = analyzeSentiment(title);
            
            news.push({
              id: `gold-${Date.now()}-${foundNews}`,
              category: '黄金',
              title,
              link: link.startsWith('http') ? link : `https://www.gold.org${link}`,
              summary,
              sentiment,
              timestamp: new Date().toISOString(),
              source: 'World Gold Council'
            });
            foundNews++;
          }
        }
      });

      if (foundNews >= 5) break;
    }

    return news;
  } catch (error) {
    console.error('抓取黄金新闻失败:', error);
    return [];
  }
}

// 抓取A股科技股新闻
async function fetchChinaTechNews() {
  try {
    const response = await axios.get('https://finance.sina.com.cn/stock/');
    const $ = cheerio.load(response.data);
    const news = [];

    // 尝试不同的新闻选择器
    const possibleSelectors = [
      '.news-list li',
      '.list_009 li',
      '.blk120 li',
      'article',
      'h3 a',
      'h2 a'
    ];

    let foundNews = 0;
    for (const selector of possibleSelectors) {
      $(selector).each((index, element) => {
        if (foundNews < 5) {
          const title = $(element).find('a').text().trim() || $(element).text().trim();
          const link = $(element).find('a').attr('href');

          if (title && link) {
            const summary = generateSummary(title);
            const sentiment = analyzeSentiment(title);
            
            news.push({
              id: `china-tech-${Date.now()}-${foundNews}`,
              category: 'A股科技股',
              title,
              link: link.startsWith('http') ? link : `https://finance.sina.com.cn${link}`,
              summary,
              sentiment,
              timestamp: new Date().toISOString(),
              source: '新浪财经'
            });
            foundNews++;
          }
        }
      });

      if (foundNews >= 5) break;
    }

    return news;
  } catch (error) {
    console.error('抓取A股科技股新闻失败:', error);
    return [];
  }
}

// 抓取美股新闻
async function fetchUSStockNews() {
  try {
    const response = await axios.get('https://www.cnbc.com/stocks/');
    const $ = cheerio.load(response.data);
    const news = [];

    // 尝试不同的新闻选择器
    const possibleSelectors = [
      '.Card-title',
      'article',
      '.LatestNews-item',
      '.RiverHeadline',
      'h3 a',
      'h2 a'
    ];

    let foundNews = 0;
    for (const selector of possibleSelectors) {
      $(selector).each((index, element) => {
        if (foundNews < 5) {
          let title = '';
          let link = '';
          
          if ($(element).hasClass('Card-title')) {
            title = $(element).text().trim();
            link = $(element).parent('a').attr('href');
          } else if ($(element).is('article')) {
            title = $(element).find('h2').text().trim() || $(element).find('h3').text().trim();
            link = $(element).find('a').attr('href');
          } else if ($(element).is('a')) {
            title = $(element).text().trim();
            link = $(element).attr('href');
          } else {
            title = $(element).text().trim();
            link = $(element).find('a').attr('href');
          }

          if (title && link) {
            const summary = generateSummary(title);
            const sentiment = analyzeSentiment(title);
            
            news.push({
              id: `us-stock-${Date.now()}-${foundNews}`,
              category: '美股',
              title,
              link: link.startsWith('http') ? link : `https://www.cnbc.com${link}`,
              summary,
              sentiment,
              timestamp: new Date().toISOString(),
              source: 'CNBC'
            });
            foundNews++;
          }
        }
      });

      if (foundNews >= 5) break;
    }

    return news;
  } catch (error) {
    console.error('抓取美股新闻失败:', error);
    return [];
  }
}

// 导入备用数据
const { fallbackNews } = require('../fallback-data');

// 抓取国际重大新闻
async function fetchInternationalNews() {
  try {
    const response = await axios.get('https://www.bbc.com/news');
    const $ = cheerio.load(response.data);
    const news = [];

    // 尝试不同的新闻选择器
    const possibleSelectors = [
      '.gs-c-promo-heading',
      'h3 a',
      'article',
      '.media__link'
    ];

    let foundNews = 0;
    for (const selector of possibleSelectors) {
      $(selector).each((index, element) => {
        if (foundNews < 5) {
          let title = '';
          let link = '';
          
          if ($(element).is('a')) {
            title = $(element).text().trim();
            link = $(element).attr('href');
          } else if ($(element).is('article')) {
            title = $(element).find('h3').text().trim() || $(element).find('h2').text().trim();
            link = $(element).find('a').attr('href');
          } else {
            title = $(element).text().trim();
            link = $(element).find('a').attr('href');
          }

          if (title && link) {
            const summary = generateSummary(title);
            const sentiment = analyzeSentiment(title);
            
            news.push({
              id: `international-${Date.now()}-${foundNews}`,
              category: '国际重大新闻',
              title,
              link: link.startsWith('http') ? link : `https://www.bbc.com${link}`,
              summary,
              sentiment,
              timestamp: new Date().toISOString(),
              source: 'BBC News'
            });
            foundNews++;
          }
        }
      });

      if (foundNews >= 5) break;
    }

    return news;
  } catch (error) {
    console.error('抓取国际重大新闻失败:', error);
    return [];
  }
}

// 抓取所有数据
async function fetchAllData() {
  console.log('开始抓取最新新闻数据...');

  const [cryptoNews, goldNews, chinaTechNews, usStockNews, internationalNews] = await Promise.all([
    fetchCryptoNews(),
    fetchGoldNews(),
    fetchChinaTechNews(),
    fetchUSStockNews(),
    fetchInternationalNews()
  ]);

  // 如果无法抓取到足够的新闻，使用备用数据
  const allNews = [];
  
  // 确保每个类别至少有2条新闻
  if (cryptoNews.length < 2) {
    allNews.push(...fallbackNews.filter(n => n.category === '加密货币').slice(0, 5));
  } else {
    allNews.push(...cryptoNews);
  }

  if (goldNews.length < 2) {
    allNews.push(...fallbackNews.filter(n => n.category === '黄金').slice(0, 3));
  } else {
    allNews.push(...goldNews);
  }

  if (chinaTechNews.length < 2) {
    allNews.push(...fallbackNews.filter(n => n.category === 'A股科技股').slice(0, 4));
  } else {
    allNews.push(...chinaTechNews);
  }

  if (usStockNews.length < 2) {
    allNews.push(...fallbackNews.filter(n => n.category === '美股').slice(0, 4));
  } else {
    allNews.push(...usStockNews);
  }

  // 添加国际重大新闻
  if (internationalNews.length < 2) {
    // 从备用数据中添加国际新闻（如果有的话）
    const internationalFallback = fallbackNews.filter(n => n.category === '国际重大新闻');
    if (internationalFallback.length > 0) {
      allNews.push(...internationalFallback);
    } else {
      // 如果没有备用数据，创建一些示例新闻
      allNews.push(
        {
          id: `international-fallback-1`,
          category: '国际重大新闻',
          title: '美伊冲突升级，原油价格上涨',
          link: 'https://www.bbc.com/news/world-middle-east-1234567',
          summary: '美伊冲突升级，原油价格上涨，全球市场波动。',
          sentiment: '利空',
          timestamp: new Date(Date.now() - 1800000).toISOString(),
          source: 'BBC News'
        },
        {
          id: `international-fallback-2`,
          category: '国际重大新闻',
          title: '中国经济数据超预期，全球股市上涨',
          link: 'https://www.bbc.com/news/business-1234567',
          summary: '中国经济数据超预期，全球股市上涨，投资者信心增强。',
          sentiment: '利多',
          timestamp: new Date(Date.now() - 3600000).toISOString(),
          source: 'BBC News'
        },
        {
          id: `international-fallback-3`,
          category: '国际重大新闻',
          title: '气候变化峰会达成共识，碳减排目标明确',
          link: 'https://www.bbc.com/news/science-environment-1234567',
          summary: '气候变化峰会达成共识，碳减排目标明确，环保概念股上涨。',
          sentiment: '利多',
          timestamp: new Date(Date.now() - 5400000).toISOString(),
          source: 'BBC News'
        }
      );
    }
  } else {
    allNews.push(...internationalNews);
  }

  // 保存到数据文件
  const dataPath = path.join(dataDir, 'news.json');
  fs.writeFileSync(dataPath, JSON.stringify(allNews, null, 2));
  console.log(`成功保存 ${allNews.length} 条新闻数据`);

  // 生成情感统计数据
  const sentimentStats = {
    crypto: { positive: 0, negative: 0, neutral: 0 },
    gold: { positive: 0, negative: 0, neutral: 0 },
    chinaTech: { positive: 0, negative: 0, neutral: 0 },
    usStock: { positive: 0, negative: 0, neutral: 0 },
    international: { positive: 0, negative: 0, neutral: 0 }
  };

  allNews.forEach(news => {
    const category = {
      '加密货币': 'crypto',
      '黄金': 'gold',
      'A股科技股': 'chinaTech',
      '美股': 'usStock',
      '国际重大新闻': 'international'
    }[news.category];

    if (news.sentiment === '利多') {
      sentimentStats[category].positive++;
    } else if (news.sentiment === '利空') {
      sentimentStats[category].negative++;
    } else {
      sentimentStats[category].neutral++;
    }
  });

  const statsPath = path.join(dataDir, 'sentiment.json');
  fs.writeFileSync(statsPath, JSON.stringify(sentimentStats, null, 2));
  console.log('情感统计数据已更新');

  return allNews;
}

// 导出函数
module.exports = {
  fetchAllData,
  fetchCryptoNews,
  fetchGoldNews,
  fetchChinaTechNews,
  fetchUSStockNews,
  analyzeSentiment,
  generateSummary
};

// 如果直接运行此文件，则立即抓取数据
if (require.main === module) {
  fetchAllData().then(() => {
    console.log('数据抓取完成');
  }).catch(error => {
    console.error('数据抓取失败:', error);
  });
}